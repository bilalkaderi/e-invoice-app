"use server";

import { prisma } from "@/lib/prisma";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireCompany } from "@/lib/session";
import { invoiceXml, formatDate } from "@/lib/xrechnung";

const invoiceSchema = z.object({
    customerId: z.coerce.number().int().positive(),
    deliveryDate: z.iso.date(),
    items: z.array(z.object({
        description: z.string().trim().min(1),
        quantity: z.coerce.number().positive(),
        unitPrice: z.coerce.number().positive(),
    })).min(1),
    vatRate: z.coerce.number().refine((rate) => rate === 19 || rate === 7),
});

export async function createInvoice(previousState: { message: string }, formData: FormData) {
    if (process.env.NODE_ENV === "production") {
        return { message: "Creating invoices is disabled in this demo." }
    }
    const company = await requireCompany();

    const quantities=formData.getAll("quantity");
    const unitPrices=formData.getAll("unitPrice");
    const items=formData.getAll("description").map((description, index)=>({
        description,
        quantity: quantities[index],
        unitPrice: unitPrices[index],
    }));

    const result = invoiceSchema.safeParse({
        customerId: formData.get("customerId"),
        deliveryDate: formData.get("deliveryDate"),
        items,
        vatRate: formData.get("vatRate")
    });

    if (!result.success) {
        return { message: "Invalid input! Please check your entries and try again." };
    }

    const { customerId, deliveryDate, vatRate } = result.data;
    const customer = await prisma.customer.findFirst({
        where: { id: customerId, companyId: company.id },
    });
    if (!customer) return { message: "Customer not found." };

    await prisma.invoice.create({
        data: {
            companyId: company.id,
            customerId,
            deliveryDate: new Date(deliveryDate),
            items: {
                create: result.data.items.map((item)=> ({
                    description: item.description,
                    quantity: item.quantity,
                    unitPriceCents: Math.round(item.unitPrice * 100),
                    vatRate
                })),
            },
        },
    });

    redirect("/invoices");
}

export async function finaliseInvoice(formData: FormData) {
    if (process.env.NODE_ENV === "production") return;
    const company = await requireCompany();

    const invoiceId = z.coerce.number().int().positive().parse(formData.get("invoiceId"));
    const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });
    const issueDate = new Date(today);
    const dueDate = new Date(today);
    dueDate.setUTCDate(dueDate.getUTCDate() + 14);

    await prisma.$transaction(async (tx) => {
        const claimed = await tx.invoice.updateMany({
            where: { id: invoiceId, companyId: company.id, status: "draft" },
            data: { status: "finalised", issueDate, dueDate }
        });
        if (claimed.count === 0) return;


        const invoice = await tx.invoice.findUniqueOrThrow({
            where: { id: invoiceId },
            include: { company: true, customer: true, items: { orderBy: { id: "asc" } } },
        });

        const updatedCompany = await tx.company.update({
            where: { id: invoice.companyId },
            data: { lastInvoiceNumber: { increment: 1 } },
        });
        const year = today.slice(0, 4);
        const number = `${year}-${String(updatedCompany.lastInvoiceNumber).padStart(4, "0")}`;

        const xml = invoiceXml({
            number,
            issueDate: formatDate(issueDate),
            dueDate: formatDate(dueDate),
            deliveryDate: formatDate(invoice.deliveryDate),
            buyerReference: invoice.customer.buyerReference,
            iban: invoice.company.iban,
            vatRate: invoice.items[0].vatRate,
            seller: invoice.company,
            buyer: invoice.customer,
            lines: invoice.items.map((item) => ({
                ...item,
                quantity: Number(item.quantity),
            })),
        });

        await tx.invoice.update({
            where: { id: invoiceId },
            data: { number, xml },
        });

    });

    refresh();
}

export async function markAsPaid(formData: FormData) {
    if (process.env.NODE_ENV === "production") return;
    const company = await requireCompany();

    const invoiceId = z.coerce.number().int().positive().parse(formData.get("invoiceId"));
    const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });
    const paidAt = new Date(today);

    await prisma.invoice.updateMany({
        where: { id: invoiceId, companyId: company.id, status: "finalised" },
        data: { status: "paid", paidAt },
    });

    refresh();
}
"use server";

import {prisma} from "@/lib/prisma";
import {refresh} from "next/cache";
import {z} from "zod";
import { requireUser } from "@/lib/session";

const invoiceSchema = z.object({
    customerId: z.coerce.number().int().positive(),
    deliveryDate: z.iso.date(),
    description: z.string().trim().min(1),
    quantity: z.coerce.number().positive(),
    unitPrice: z.coerce.number().positive(),
    vatRate: z.coerce.number().refine((rate) => rate === 19 || rate === 7),
});

export async function createInvoice(previousState:{message:string}, formData: FormData){
    if(process.env.NODE_ENV==="production"){
        return {message: "Creating invoices is disabled in this demo."}
    }
    await requireUser();

    const result = invoiceSchema.safeParse({
        customerId: formData.get("customerId"),
        deliveryDate: formData.get("deliveryDate"),
        description: formData.get("description"),
        quantity: formData.get("quantity"),
        unitPrice: formData.get("unitPrice"),
        vatRate: formData.get("vatRate")
    });

    if(!result.success){
        return {message: "Invalid input! Please check your entries and try again."};
    }

    const {customerId, deliveryDate, description, quantity, unitPrice, vatRate} = result.data;
    const company=await prisma.company.findFirstOrThrow();


    await prisma.invoice.create({
        data: {
            companyId: company.id,
            customerId,
            deliveryDate: new Date(deliveryDate),
            items: {
                create: [{description, quantity, unitPriceCents: Math.round(unitPrice * 100), vatRate}],
            },
        },
    });

    refresh();
    return {message: ""};
}

export async function finaliseInvoice(formData: FormData){
    if(process.env.NODE_ENV === "production") return;
    await requireUser();

    const invoiceId=z.coerce.number().int().positive().parse(formData.get("invoiceId"));
    const today=new Date().toLocaleDateString("sv-SE", {timeZone: "Europe/Berlin"});
    const issueDate=new Date(today);
    const dueDate=new Date(today);
    dueDate.setUTCDate(dueDate.getUTCDate() + 14);

    await prisma.$transaction(async (tx) => {
        const claimed = await tx.invoice.updateMany({
            where: {id: invoiceId, status: "draft"},
            data: {status: "finalised", issueDate, dueDate}
        });
        if (claimed.count === 0) return;

        
        const invoice = await tx.invoice.findUniqueOrThrow({where: {id: invoiceId}});
        const company = await tx.company.update({
            where: {id: invoice.companyId},
            data: {lastInvoiceNumber: {increment: 1}},
        });
        const year = today.slice(0, 4);
        const number = `${year}-${String(company.lastInvoiceNumber).padStart(4, "0")}`;
        await tx.invoice.update({
            where: {id: invoiceId},
            data: {number},            
        });
    });
    refresh();
}

export async function markAsPaid(formData: FormData){
    if(process.env.NODE_ENV === "production") return;
    await requireUser();
    
    const invoiceId=z.coerce.number().int().positive().parse(formData.get("invoiceId"));
    const today=new Date().toLocaleDateString("sv-SE", {timeZone: "Europe/Berlin"});
    const paidAt=new Date(today);
    
    await prisma.invoice.updateMany({
        where: {id: invoiceId, status: "finalised"},
        data: {status: "paid", paidAt},
    });

    refresh();
}
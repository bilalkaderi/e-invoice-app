"use server";

import {prisma} from "@/lib/prisma";
import {refresh} from "next/cache";
import {z} from "zod";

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
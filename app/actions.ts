"use server";

import {prisma} from "@/lib/prisma";
import {refresh} from "next/cache";
import {z} from "zod";
import { requireUser } from "@/lib/session";

const customerSchema=z.object({
    name: z.string().trim().min(1),
    city: z.string().trim().min(1),
    email: z.email(),
    postalCode: z.string().trim().regex(/^\d{5}$/),
    street: z.string().trim().min(1),
    buyerReference: z.string().trim().min(1)
});

export async function createCustomer(previousState:{message:string}, formData: FormData){
    if (process.env.NODE_ENV === "production") {
        return {message: "Adding customers is disabled in this demo."};
    }
    await requireUser();

    const result = customerSchema.safeParse({
        name: formData.get("name"),
        city: formData.get("city"),
        email: formData.get("email"),
        postalCode: formData.get("postalCode"),
        street: formData.get("street"),
        buyerReference: formData.get("buyerReference")
    });
    if(!result.success){
        return {message: "Invalid input! Please check your entries and try again."};
    }

    await prisma.customer.create({
        data: result.data
    });

    refresh();
    return {message: ""};
}
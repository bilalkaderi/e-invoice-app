"use server";

import {prisma} from "@/lib/prisma";
import {refresh} from "next/cache";
import {z} from "zod";

const customerSchema=z.object({
    name: z.string().trim().min(1),
    city: z.string().trim().min(1)
});

export async function createCustomer(previousState:{message:string}, formData: FormData){
    if (process.env.NODE_ENV === "production") {
        return {message: "Adding customers is disabled in this demo."};
    }
    
    const result = customerSchema.safeParse({
        name: formData.get("name"),
        city: formData.get("city")
    });
    if(!result.success){
        return {message: "Invalid input. Please provide both name and city."};
    }

    await prisma.customer.create({
        data: {
            name: result.data.name,
            city: result.data.city
        }
    });
    refresh();
    return {message: ""};
}
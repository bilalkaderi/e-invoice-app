"use server";

import {prisma} from "@/lib/prisma";
import {refresh} from "next/cache";
import {z} from "zod";
import { requireCompany } from "@/lib/session";

const customerSchema=z.object({
    name: z.string().trim().min(1, "Please enter a name."),
    city: z.string().trim().min(1, "Please enter a city."),
    email: z.email("Please enter a valid email address, for example info@example.com."),
    postalCode: z.string().trim().regex(/^\d{5}$/, "The postal code must have 5 digits."),
    street: z.string().trim().min(1, "Please enter the street and house number."),
    buyerReference: z.string().trim().min(1, "Please enter the buyer reference."),
});

type CustomerValues = z.infer<typeof customerSchema>;

export type CustomerFormState = {
    message: string;
    values: Partial<CustomerValues>;
    errors: Partial<Record<keyof CustomerValues, string[]>>;
};

export async function createCustomer(previousState: CustomerFormState, formData: FormData): Promise<CustomerFormState>{
    const text = (name: string) => String(formData.get(name) ?? "").trim();

    const values = {
        name: text("name"),
        email: text("email"),
        buyerReference: text("buyerReference"),
        street: text("street"),
        postalCode: text("postalCode"),
        city: text("city"),
    };

    if (process.env.NODE_ENV === "production") {
        return {message: "Adding customers is disabled in this demo.", values, errors: {}};
    }
    const company = await requireCompany();

    const result = customerSchema.safeParse(values);
    if(!result.success){
        return {
            message: "Please correct the marked fields.",
            values,
            errors: z.flattenError(result.error).fieldErrors,
        };
    }

    await prisma.customer.create({
        data: {...result.data, companyId: company.id},
    });

    refresh();
    return {message: "", values: {}, errors: {}};
}
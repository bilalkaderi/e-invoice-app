"use server";

import {prisma} from "@/lib/prisma";
import {z} from "zod";
import { requireUser } from "@/lib/session";
import { redirect } from "next/navigation";

// Every IBAN, rearranged as one long number, leaves a remainder of 1 when divided by 97.
// This catches typos such as a wrong or swapped digit.
function hasValidIbanChecksum(iban: string){
    // Move "DE" and the check digits to the end, and write DE as numbers (D = 13, E = 14).
    const digits = iban.slice(4) + "1314" + iban.slice(2, 4);
    return BigInt(digits) % BigInt(97) === BigInt(1);
}

const companySchema=z.object({
    name: z.string().min(1, "Please enter your company name."),
    contactName: z.string().min(1, "Please enter a contact person."),
    email: z.email("Please enter a valid email address, for example info@example.com."),
    phone: z.string().regex(/(\d.*){3}/, "Please enter a phone number with at least 3 digits."),
    street: z.string().min(1, "Please enter your street and house number."),
    postalCode: z.string().regex(/^\d{5}$/, "The postal code must have 5 digits."),
    city: z.string().min(1, "Please enter your city."),
    vatId: z.string().regex(/^DE\d{9}$/, "The VAT ID must be DE followed by 9 digits."),
    iban: z.string()
        .regex(/^DE\d{20}$/, {message: "The IBAN must be DE followed by 20 digits.", abort: true})
        .refine(hasValidIbanChecksum, "This IBAN is not valid. Please check it for typos."),
});

type CompanyValues = z.infer<typeof companySchema>;

export type CompanyFormState = {
    message: string;
    values: Partial<CompanyValues>;
    errors: Partial<Record<keyof CompanyValues, string[]>>;
};

export async function createCompany(previousState: CompanyFormState, formData: FormData): Promise<CompanyFormState>{
    const text = (name: string) => String(formData.get(name) ?? "").trim();
    // Removes all spaces and accepts lowercase: "de89 3704 ..." becomes "DE893704..."
    const code = (name: string) => text(name).replace(/\s/g, "").toUpperCase();

    const values = {
        name: text("name"),
        contactName: text("contactName"),
        email: text("email"),
        phone: text("phone"),
        street: text("street"),
        postalCode: text("postalCode"),
        city: text("city"),
        vatId: code("vatId"),
        iban: code("iban"),
    };

    if (process.env.NODE_ENV === "production") {
        return {message: "Creating a company is disabled in this demo.", values, errors: {}};
    }
    const user = await requireUser();

    const existingCompany = await prisma.company.findUnique({where: {userId: user.id}});
    if (existingCompany) redirect("/");

    const result = companySchema.safeParse(values);
    if(!result.success){
        return {
            message: "Please correct the marked fields.",
            values,
            errors: z.flattenError(result.error).fieldErrors,
        };
    }

    await prisma.company.create({
        data: {...result.data, userId: user.id},
    });

    redirect("/");
}

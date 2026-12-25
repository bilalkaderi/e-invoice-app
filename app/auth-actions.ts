"use server";

import { auth } from "@/lib/auth";
import { APIError } from "better-auth/api";
import { redirect } from "next/navigation";
import { z } from "zod";

const signUpSchema= z.object({
    name: z.string().trim().min(1),
    email: z.email(),
    password: z.string().min(8),
});

export async function signUp(previousState: {message: string}, formData: FormData){
    const result = signUpSchema.safeParse({
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password"),
    });
    if(!result.success){
        return {message: "Invalid details! Please check your entries and try again."};
    }

    try {
        await auth.api.signUpEmail({body: result.data});
    }catch(error) {
        if(error instanceof APIError ) return {message: error.message};
        throw error;
    }

    redirect("/invoices");
}
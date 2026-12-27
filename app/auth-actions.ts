"use server";

import { auth } from "@/lib/auth";
import { APIError } from "better-auth/api";
import { redirect } from "next/navigation";
import { z } from "zod";
import { headers } from "next/headers";

const signUpSchema= z.object({
    name: z.string().trim().min(1),
    email: z.email(),
    password: z.string().min(8),
});

const signInSchema= z.object({
    email: z.email(),
    password: z.string().min(1),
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

export async function signIn(previousState: {message: string}, formData: FormData){
    const result = signInSchema.safeParse({
        email: formData.get("email"),
        password: formData.get("password"),
    });
    if(!result.success){
        return {message: "Invalid details! Please check your entries and try again."};
    }

    try {
        await auth.api.signInEmail({body: result.data});
    }catch(error) {
        if(error instanceof APIError ) return {message: error.message};
        throw error;
    }

    redirect("/invoices");
}

export async function signOut(){
    await auth.api.signOut({headers: await headers()});
    redirect("/sign-in");
}

export async function startDemo(){
    const email= process.env.DEMO_EMAIL;
    const password= process.env.DEMO_PASSWORD;
    if(!email || !password) redirect ("/sign-in");

    await auth.api.signInEmail({body: {email, password}});
    redirect("/invoices");
}
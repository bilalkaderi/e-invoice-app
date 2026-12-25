"use client";

import { useActionState } from "react";
import { signUp } from "@/app/auth-actions";


export default function SignUpForm(){
    const [state, formAction, pending] = useActionState(signUp, {message: ""});

    return (
        <form className="mt-4 grid max-w-md gap-2" action={formAction}>
            <h2 className="">Sign Up</h2>
            <label className="grid gap-1">
                Name
                <input name="name" className="rounded border p-2" type="text" autoComplete="name" required />
            </label>
            <label className="grid gap-1">
                Email
                <input name="email" className="rounded border p-2" type="email" autoComplete="email" required />
            </label>
            <label className="grid gap-1">
                Password (at least 8 characters)
                <input name="password" className="rounded border p-2" type="password" autoComplete="new-password" minLength={8} required />
            </label>

            <p className="text-red-600" aria-live="polite">
                {state.message}
            </p>
            <button className="rounded bg-blue-600 px-4 py-2 text-white" disabled={pending}>
                {pending ? "Creating account..." : "Sign up"}
            </button>
        </form>
    );
}
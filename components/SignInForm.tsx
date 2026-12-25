"use client";

import { useActionState } from "react";
import { signIn } from "@/app/auth-actions";

export default function SignInForm(){
    const [state, formAction, pending] = useActionState(signIn, {message: ""});

    return (
        <form className="mt-4 grid max-w-md gap-2" action={formAction}>
            <h2 className="">Sign In</h2>
            <label className="grid gap-1">
                Email
                <input name="email" className="rounded border p-2" type="email" autoComplete="email" required />
            </label>
            <label className="grid gap-1">
                Your Password
                <input name="password" className="rounded border p-2" type="password" autoComplete="current-password" minLength={8} required />
            </label>

            <p className="text-red-600" aria-live="polite">
                {state.message}
            </p>
            <button className="rounded bg-blue-600 px-4 py-2 text-white" disabled={pending}>
                {pending ? "Signing in..." : "Sign In"}
            </button>
        </form>
    );
}
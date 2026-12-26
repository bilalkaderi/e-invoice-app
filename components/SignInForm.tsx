"use client";

import { useActionState } from "react";
import { signIn } from "@/app/auth-actions";
import FormField from "@/components/FormField";

export default function SignInForm(){
    const [state, formAction, pending] = useActionState(signIn, {message: ""});

    return (
        <form className="panel grid gap-5" action={formAction}>
            {state.message && <p role="alert" className="alert">{state.message}</p>}

            <FormField label="Email" name="email" type="email" autoComplete="email" />
            <FormField label="Password" name="password" type="password" autoComplete="current-password" minLength={8} />

            <button className="button w-full" disabled={pending}>
                {pending ? "Signing in..." : "Sign in"}
            </button>
        </form>
    );
}

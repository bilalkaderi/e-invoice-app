"use client";

import { useActionState } from "react";
import { signUp } from "@/app/auth-actions";
import FormField from "@/components/FormField";

export default function SignUpForm(){
    const [state, formAction, pending] = useActionState(signUp, {message: ""});

    return (
        <form className="panel grid gap-5" action={formAction}>
            {state.message && <p role="alert" className="alert">{state.message}</p>}

            <FormField label="Name" name="name" autoComplete="name" />
            <FormField label="Email" name="email" type="email" autoComplete="email" />
            <FormField label="Password (at least 8 characters)" name="password" type="password" autoComplete="new-password" minLength={8} />

            <button className="button w-full" disabled={pending}>
                {pending ? "Creating account..." : "Create account"}
            </button>
        </form>
    );
}

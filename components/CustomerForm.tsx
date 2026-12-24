"use client";

import {useActionState} from "react";
import {createCustomer} from "@/app/actions";

export default function CustomerForm(){
    const [state, formAction, pending]= useActionState(createCustomer, {message:""});
    return(
        <form className="mt-4 flex gap-2"
                action={formAction}
                >
                <input
                    className="rounded border p-2"
                    placeholder="Customer Name"
                    name="name"
                />
                <input
                    className="rounded border p-2"
                    placeholder="City"
                    name="city"
                />
                <p className="text-red-600" aria-live="polite">
                    {state.message}
                </p>
                <button className="rounded bg-blue-600 px-4 py-2 text-white" disabled={pending}>
                    {pending ? "Adding..." : "Add Customer"}
                </button>
            </form>
    )
}
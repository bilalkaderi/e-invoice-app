"use client";

import {useActionState} from "react";
import {createCustomer, type CustomerFormState} from "@/app/actions";
import FormField from "@/components/FormField";

const initialState: CustomerFormState = {message: "", values: {}, errors: {}};

export default function CustomerForm(){
    const [state, formAction, pending]= useActionState(createCustomer, initialState);
    const {message, values, errors} = state;

    return (
        <form className="mt-4 grid max-w-xl gap-4" action={formAction} noValidate>
            {message && (
                <p role="alert" className="rounded border border-red-600 bg-red-50 p-3 text-red-700">
                    {message}
                </p>
            )}

            <FormField label="Customer name" name="name" autoComplete="off"
                defaultValue={values.name} error={errors.name?.[0]} />
            <FormField label="Email" name="email" type="email" autoComplete="off"
                defaultValue={values.email} error={errors.email?.[0]} />
            <FormField label="Street and house number" name="street" autoComplete="off"
                defaultValue={values.street} error={errors.street?.[0]} />

            <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Postal code" name="postalCode" autoComplete="off" placeholder="10115"
                    defaultValue={values.postalCode} error={errors.postalCode?.[0]} />
                <FormField label="City" name="city" autoComplete="off"
                    defaultValue={values.city} error={errors.city?.[0]} />
            </div>

            <FormField label="Buyer reference (Leitweg-ID or order number)" name="buyerReference" autoComplete="off"
                defaultValue={values.buyerReference} error={errors.buyerReference?.[0]} />

            <button className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-60" disabled={pending}>
                {pending ? "Adding..." : "Add customer"}
            </button>
        </form>
    );
}

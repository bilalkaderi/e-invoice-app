"use client";

import { useActionState } from "react";
import { createCompany, type CompanyFormState } from "@/app/company/actions";
import FormField from "@/components/FormField";

const initialState: CompanyFormState = {message: "", values: {}, errors: {}};

export default function CompanyForm(){
    const [state, formAction, pending] = useActionState(createCompany, initialState);
    const {message, values, errors} = state;

    // noValidate turns off the browser's own pop-ups, so all errors look the same.
    return (
        <form className="mt-4 grid max-w-xl gap-4" action={formAction} noValidate>
            {message && (
                <p role="alert" className="rounded border border-red-600 bg-red-50 p-3 text-red-700">
                    {message}
                </p>
            )}

            <FormField label="Company name" name="name" autoComplete="organization"
                defaultValue={values.name} error={errors.name?.[0]} />
            <FormField label="Contact person" name="contactName" autoComplete="name"
                defaultValue={values.contactName} error={errors.contactName?.[0]} />

            <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Email" name="email" type="email" autoComplete="email"
                    defaultValue={values.email} error={errors.email?.[0]} />
                <FormField label="Phone number" name="phone" type="tel" autoComplete="tel" placeholder="+49 30 123456"
                    defaultValue={values.phone} error={errors.phone?.[0]} />
            </div>

            <FormField label="Street and house number" name="street" autoComplete="street-address"
                defaultValue={values.street} error={errors.street?.[0]} />

            <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Postal code" name="postalCode" autoComplete="postal-code" placeholder="10115"
                    defaultValue={values.postalCode} error={errors.postalCode?.[0]} />
                <FormField label="City" name="city" autoComplete="address-level2"
                    defaultValue={values.city} error={errors.city?.[0]} />
            </div>

            <FormField label="VAT ID" name="vatId" placeholder="DE123456789"
                defaultValue={values.vatId} error={errors.vatId?.[0]} />
            <FormField label="IBAN" name="iban" placeholder="DE89 3704 0044 0532 0130 00"
                defaultValue={values.iban} error={errors.iban?.[0]} />

            <button className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-60" disabled={pending}>
                {pending ? "Registering..." : "Register company"}
            </button>
        </form>
    );
}

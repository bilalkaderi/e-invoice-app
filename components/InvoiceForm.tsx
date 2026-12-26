"use client";

import { useActionState, useState } from "react";
import { createInvoice } from "@/app/invoices/actions";

type InvoiceFormProps = {
    customers: { id: number; name: string }[];
};

export default function InvoiceForm({ customers }: InvoiceFormProps) {
    const [rows, setRows] = useState([1]);
    const [state, formAction, pending] = useActionState(createInvoice, { message: "" });

    return (
        <form className="grid gap-12" action={formAction}>
            {state.message && <p role="alert" className="alert">{state.message}</p>}

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
                <label className="grid content-start gap-1.5 sm:col-span-2 lg:col-span-1">
                    <span className="label">Customer</span>
                    <select name="customerId" className="field" required defaultValue="">
                        <option value="" disabled>Choose a customer</option>
                        {customers.map((customer) => (
                            <option key={customer.id} value={customer.id}>{customer.name}</option>
                        ))}
                    </select>
                </label>
                <label className="grid content-start gap-1.5">
                    <span className="label">Delivery date</span>
                    <input type="date" name="deliveryDate" className="field" required />
                </label>
                <label className="grid content-start gap-1.5">
                    <span className="label">VAT rate</span>
                    <select name="vatRate" className="field" defaultValue="19">
                        <option value="19">19%</option>
                        <option value="7">7%</option>
                    </select>
                </label>
            </div>

            <section>
                <h2 className="mb-6 border-t-[10px] border-ink pt-4 text-3xl">Items</h2>

                {rows.map((row, index) => (
                    <div key={row} className="grid grid-cols-2 gap-x-5 gap-y-4 border-b border-line py-6 first-of-type:pt-0 lg:grid-cols-[2.5rem_1fr_8rem_11rem_6rem] lg:items-end">
                        <span aria-hidden="true" className="label col-span-2 text-blue-deep lg:col-span-1 lg:pb-3.5">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <label className="col-span-2 grid gap-1.5 lg:col-span-1">
                            <span className="label">Description</span>
                            <input name="description" className="field" required />
                        </label>
                        <label className="grid gap-1.5">
                            <span className="label">Hours</span>
                            <input type="number" name="quantity" step="0.01" min="0.01" className="field" required />
                        </label>
                        <label className="grid gap-1.5">
                            <span className="label">€ per hour, net</span>
                            <input type="number" name="unitPrice" step="0.01" min="0.01" className="field" required />
                        </label>
                        {rows.length > 1 && (
                            <button type="button" aria-label={`Remove item ${index + 1}`}
                                className="min-h-12 justify-self-start font-semibold text-wrong underline underline-offset-4"
                                onClick={() => setRows(rows.filter((r) => r !== row))}>
                                Remove
                            </button>
                        )}
                    </div>
                ))}

                <button type="button" className="button button-outline mt-6" onClick={() => setRows([...rows, Math.max(...rows) + 1])}>
                    Add item
                </button>
            </section>

            <button className="button min-h-14 w-full text-lg sm:w-auto sm:justify-self-start sm:px-10" disabled={pending}>
                {pending ? "Saving..." : "Create draft"}
            </button>
        </form>
    );
}

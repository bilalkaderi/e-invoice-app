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
        <form className="mt-4 grid max-w-md gap-2" action={formAction}>
            <label className="grid gap-1">
                Customer
                <select name="customerId" className="rounded border p-2" required defaultValue="">
                    <option value="" disabled>Choose a customer</option>
                    {customers.map((customer) => (
                        <option key={customer.id} value={customer.id}>{customer.name}</option>
                    ))}
                </select>
            </label>

            <label className="grid gap-1">
                Delivery date
                <input type="date" name="deliveryDate" className="rounded border p-2" required />
            </label>

            {rows.map((row) => (
                <div key={row} className="grid gap-2 rounded border p-3">
                    <label className="grid gap-1">
                        Description
                        <input name="description" className="rounded border p-2" required />
                    </label>
                    <label className="grid gap-1">
                        Quantity (hours)
                        <input type="number" name="quantity" step="0.01" min="0.01" className="rounded border p-2" required />
                    </label>
                    <label className="grid gap-1">
                        Price per hour (€, without VAT)
                        <input type="number" name="unitPrice" step="0.01" min="0.01" className="rounded border p-2" required />
                    </label>
                    
                    {rows.length > 1 && (
                        <button type="button" className="text-red-600" onClick={() => setRows(rows.filter((r) => r !== row))}>
                            Remove item
                        </button>
                    )}
                </div>
            ))}

            <button type="button" className="rounded border p-2" onClick={()=> setRows([...rows, Math.max(...rows)+1])}>
                Add item
            </button>

            <label className="grid gap-1">
                VAT rate
                <select name="vatRate" className="rounded border p-2" defaultValue="19">
                    <option value="19">19%</option>
                    <option value="7">7%</option>
                </select>
            </label>

            <p className="text-red-600" aria-live="polite">
                {state.message}
            </p>
            <button className="rounded bg-blue-600 px-4 py-2 text-white" disabled={pending}>
                {pending ? "Saving..." : "Create draft"}
            </button>
        </form>
    );
}

import {connection} from "next/server";
import {prisma} from "@/lib/prisma";
import { grossTotalCents, formatEuro } from "@/lib/xrechnung";
import InvoiceForm from "@/components/InvoiceForm";
import { finaliseInvoice, markAsPaid } from "./actions";
import { requireCompany } from "@/lib/session";

export default async function InvoicesPage(){
    await connection();
    const company = await requireCompany();
    const invoices= await prisma.invoice.findMany({
        where: {companyId: company.id},
        omit: {xml: true},
        include: {customer: true, items: true},
        orderBy: {id: "desc"},
    });
    const customers = await prisma.customer.findMany({
        where: {companyId: company.id},
        select: {id: true, name: true},
        orderBy: {name: "asc"},
    });
    
    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold">Invoices</h1>
            <p>Here you can view all your invoices.</p>

            <InvoiceForm customers={customers} />

            <ul className="mt-6 space-y-4">
                {invoices.map((invoice)=>{
                    const lines = invoice.items.map((item)=>({
                        ...item,
                        quantity: Number(item.quantity),
                    }));
                    const total= grossTotalCents(lines, lines[0]?.vatRate ?? 0);

                    return (<li key={invoice.id} className="rounded-lg border p-4">
                    <p>{invoice.number ?? "Draft"}</p>
                    <p>{invoice.customer.name}</p>
                    <p>{invoice.status}</p>
                    <p>{invoice.status !== "draft" && (
                        <a className="text-blue-600 underline" href={`/invoices/${invoice.id}/xrechnung`} download={`${invoice.number}.xml`}>
                            Download XRechnung
                        </a>
                        )}
                    </p>
                    <p>{formatEuro(total)}</p>
                    {invoice.status === "draft" && (
                        <form action={finaliseInvoice}>
                            <input type="hidden" name="invoiceId" value={invoice.id} />
                            <button className="rounded bg-blue-600 px-4 py-2 text-white">Finalise</button>
                        </form>
                    )}
                    {invoice.status === "finalised" && (
                        <form action={markAsPaid}>
                            <input type="hidden" name="invoiceId" value={invoice.id} />
                            <button className="rounded bg-blue-600 px-4 py-2 text-white">Mark as Paid</button>
                        </form>
                    )}
                </li>
                );
                })}
            </ul>
        </main>
    );
}
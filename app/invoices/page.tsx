import Link from "next/link";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { grossTotalCents, formatEuro } from "@/lib/xrechnung";
import StatusBars from "@/components/StatusBars";
import { finaliseInvoice, markAsPaid } from "./actions";
import { requireCompany } from "@/lib/session";

function showDate(date: Date) {
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Berlin" });
}

export default async function InvoicesPage() {
    await connection();
    const company = await requireCompany();
    const rows = await prisma.invoice.findMany({
        where: { companyId: company.id },
        omit: { xml: true },
        include: { customer: true, items: true },
        orderBy: { id: "desc" },
    });

    const invoices = rows.map((invoice) => {
        const lines = invoice.items.map((item) => ({
            ...item,
            quantity: Number(item.quantity),
        }));
        return { ...invoice, total: grossTotalCents(lines, lines[0]?.vatRate ?? 0) };
    });

    // Adds up the totals of all invoices with one status
    const sumOf = (status: string) => invoices
        .filter((invoice) => invoice.status === status)
        .reduce((sum, invoice) => sum + invoice.total, 0);


    const isDemo = process.env.NODE_ENV === "production";

    return (
        <main className="page">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
                <h1 className="page-title">Invoices</h1>
                <Link href="/invoices/new" className="button">New invoice</Link>
            </div>
            {isDemo && (
                <p className="mb-10 border-l-[10px] border-blue bg-mist px-5 py-3">
                    This is a demo. You can look around and download the XRechnung files, but nothing is saved.
                </p>
            )}

            <dl className="frame mb-14 grid gap-x-10 gap-y-6 py-7 pr-6 sm:grid-cols-[1.6fr_1fr_1fr] sm:items-end sm:p-9">
                <div>
                    <dt>Waiting for payment</dt>
                    <dd className="font-mono text-[clamp(2rem,5vw,3.5rem)] leading-tight font-bold tracking-[-0.06em]">{formatEuro(sumOf("finalised"))}</dd>
                </div>
                <div>
                    <dt>Paid</dt>
                    <dd className="font-mono text-2xl font-bold tracking-[-0.04em]">{formatEuro(sumOf("paid"))}</dd>
                </div>
                <div>
                    <dt>In drafts</dt>
                    <dd className="font-mono text-2xl font-bold tracking-[-0.04em]">{formatEuro(sumOf("draft"))}</dd>
                </div>
            </dl>

            {invoices.length === 0 ? (
                <p className="border-t-2 border-ink pt-6 text-xl">
                    No invoices yet. <Link href="/invoices/new" className="text-link">Write your first one</Link>
                </p>
            ) : (
                <ul className="border-t-2 border-ink">
                    {invoices.map((invoice) => (
                        <li key={invoice.id} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b border-line py-5 lg:grid-cols-[7rem_1fr_8.5rem_9rem_17rem]">
                            <p className="label text-blue-deep">{invoice.number ?? "No number"}</p>
                            <div className="col-span-2 row-start-2 lg:col-span-1 lg:row-start-auto">
                                <h2 className="text-[clamp(1.25rem,2.4vw,1.625rem)] leading-tight">{invoice.customer.name}</h2>
                                {invoice.dueDate && invoice.status === "finalised" && (
                                    <p className="text-[0.9375rem]">Due {showDate(invoice.dueDate)}</p>
                                )}
                                {invoice.paidAt && (
                                    <p className="text-[0.9375rem]">Paid {showDate(invoice.paidAt)}</p>
                                )}
                            </div>
                            <div className="justify-self-end lg:justify-self-start"><StatusBars status={invoice.status} /></div>
                            <p className="font-mono text-lg font-bold tracking-tight tabular-nums lg:text-right">{formatEuro(invoice.total)}</p>
                            <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2">
                                {invoice.status !== "draft" && (
                                    <a className="text-link" href={`/invoices/${invoice.id}/xrechnung`} download={`${invoice.number}.xml`}>
                                        XRechnung
                                    </a>
                                )}
                                {invoice.status === "draft" && (
                                    <form action={finaliseInvoice}>
                                        <input type="hidden" name="invoiceId" value={invoice.id} />
                                        <button className="button" disabled={isDemo}>Finalise</button>
                                    </form>
                                )}
                                {invoice.status === "finalised" && (
                                    <form action={markAsPaid}>
                                        <input type="hidden" name="invoiceId" value={invoice.id} />
                                        <button className="button button-outline" disabled={isDemo}>Mark as paid</button>
                                    </form>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}

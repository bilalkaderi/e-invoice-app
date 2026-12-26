import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireCompany } from "@/lib/session";
import InvoiceForm from "@/components/InvoiceForm";

export default async function NewInvoicePage() {
    const company = await requireCompany();
    const customers = await prisma.customer.findMany({
        where: { companyId: company.id },
        select: { id: true, name: true },
        orderBy: { name: "asc" },
    });

    return (
        <main className="page">
            <Link href="/invoices" className="text-link">All invoices</Link>
            <h1 className="page-title mt-4 mb-10">New invoice</h1>
            {customers.length === 0 ? (
                <p className="border-t-2 border-ink pt-6 text-xl">
                    An invoice needs a customer. <Link href="/" className="text-link">Add your first customer</Link>
                </p>
            ) : (
                <InvoiceForm customers={customers} />
            )}
        </main>
    );
}

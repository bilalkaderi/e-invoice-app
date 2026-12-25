import {connection} from "next/server";
import {prisma} from "@/lib/prisma";



export default async function InvoicesPage(){
    await connection();
    const invoices= await prisma.invoice.findMany({
        include: {customer: true},
        orderBy: {id: "desc"},
    });
    
    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold">Invoices</h1>
            <p>Here you can view all your invoices.</p>

            <ul className="mt-6 space-y-4">
                {invoices.map((invoice)=>
                <li key={invoice.id} className="rounded-lg border p-4">
                    <p>{invoice.number ?? "Draft"}</p>
                    <p>{invoice.customer.name}</p>
                    <p>{invoice.status}</p>
                    <p>{invoice.status !== "draft" && (
                        <a className="text-blue-600 underline" href={`/invoices/${invoice.id}/xrechnung`} download={`${invoice.number}.xml`}>
                            Download XRechnung
                        </a>
                        )}
                    </p>
                </li>
                )}
            </ul>
        </main>
    );
}
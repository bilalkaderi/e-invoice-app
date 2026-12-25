import {prisma} from "@/lib/prisma";
import {invoiceXml, formatDate} from "@/lib/xrechnung";

export async function GET(request: Request, {params}: {params: Promise<{id: string}>}) {
    const {id} = await params;
    const invoiceId = Number(id);
    if (!Number.isInteger(invoiceId)) {
        return new Response("Invalid invoice id", {status: 400});
    }

    const invoice = await prisma.invoice.findUnique({
        where: {id: invoiceId},
        include: {company: true, customer: true, items: {orderBy: {id: "asc"}},
        },
    });

    
    if (!invoice) {return new Response("Invoice not found", {status: 404})};
    if (invoice.status === "draft" || !invoice.number || !invoice.issueDate || !invoice.dueDate) {return new Response("Invoice is not finalised!", {status: 409})}

    const xml = invoiceXml({
        number: invoice.number,
        issueDate: formatDate(invoice.issueDate),
        dueDate: formatDate(invoice.dueDate),
        deliveryDate: formatDate(invoice.deliveryDate),
        buyerReference: invoice.customer.buyerReference,
        iban: invoice.company.iban,
        vatRate: invoice.items[0].vatRate,
        seller: invoice.company,
        buyer: invoice.customer,
        lines: invoice.items.map((item) => ({
            ...item,
            quantity: Number(item.quantity),
        })),
    });

    return new Response(xml, {
        headers: {"Content-Type": "application/xml; charset=utf-8" 
        },
    });

    
}
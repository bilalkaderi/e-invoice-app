import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";


export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return new Response("Please log in", { status: 401 });

    const { id } = await params;
    const invoiceId = Number(id);
    if (!Number.isInteger(invoiceId)) {
        return new Response("Invalid invoice id", { status: 400 });
    }

    const invoice = await prisma.invoice.findUnique({
        where: { id: invoiceId, company: { userId: session.user.id } },
    });

    if (!invoice) return new Response("Invoice not found", { status: 404 });

    if (!invoice.xml) return new Response("Invoice is not finalised!", { status: 409 });

    return new Response(invoice.xml, {
        headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
}
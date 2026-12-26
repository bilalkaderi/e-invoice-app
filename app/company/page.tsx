import CompanyForm from "@/components/CompanyForm";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function CompanyPage(){
    const user = await requireUser();
    const company = await prisma.company.findUnique({where: {userId: user.id}});

    if (company) redirect("/");

    return (
        <main className="p-8">
              <h1 className="text-3xl font-bold">E-Invoice App</h1>
              <p>Welcome to the E-Invoice App! Here you can manage your electronic invoices efficiently.</p>
              <h2 className="mt-6 text-xl font-semibold">Company</h2>
              <CompanyForm />
            </main>
    )
}
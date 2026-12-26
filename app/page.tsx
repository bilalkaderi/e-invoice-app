import {connection} from "next/server";
import {prisma} from "@/lib/prisma";
import { requireCompany } from "@/lib/session";
import CustomerForm from "@/components/CustomerForm";
import CustomerList from "@/components/CustomerList";

export default async function Home() {
  const company = await requireCompany();
  await connection();
  const customers = await prisma.customer.findMany({where: {companyId: company.id}, orderBy: {name: "asc"}});
  return (
    <main className="page">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <h1 className="page-title">Customers</h1>
        <a href="#add-customer" className="button lg:hidden">Add customer</a>
      </div>
      <div className="grid items-start gap-14 lg:grid-cols-[1fr_27rem]">
        <CustomerList customers={customers} />
        <section id="add-customer" className="scroll-mt-24 lg:sticky lg:top-24">
          <h2 className="mb-5 text-3xl">Add a customer</h2>
          <CustomerForm />
        </section>
      </div>
    </main>
  );
}

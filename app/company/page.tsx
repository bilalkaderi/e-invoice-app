import CompanyForm from "@/components/CompanyForm";
import SplitFrame from "@/components/SplitFrame";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function CompanyPage(){
    const user = await requireUser();
    const company = await prisma.company.findUnique({where: {userId: user.id}});

    if (company) redirect("/");

    return (
        <SplitFrame title="Your company." lead="These details appear on every invoice you write, so your customers know who to pay.">
            <CompanyForm />
        </SplitFrame>
    );
}

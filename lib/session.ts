import {auth} from "./auth";
import {headers} from "next/headers";
import {redirect} from "next/navigation";
import {prisma} from "./prisma";


export async function requireUser(){
    const session = await auth.api.getSession({headers: await headers()});
    if (!session) redirect("/sign-in");
    return session.user;
}

export async function requireCompany(){
    const user =await requireUser();
    const company = await prisma.company.findUnique({where: {userId: user.id}});
    if (!company) throw new Error("This user has no company yet!");
    return company;
}
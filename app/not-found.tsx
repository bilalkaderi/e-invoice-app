import Link from "next/link";

export default function NotFound(){
    return(
        <main className="page">
            <div className="frame py-10 pr-6 sm:p-14">
                <p className="font-mono text-[clamp(5rem,20vw,12rem)] leading-none font-bold tracking-[-0.08em]">404</p>
                <h1 className="mt-6 text-4xl">This page doesn&apos;t exist!</h1>
                <p className="mt-4 max-w-md text-xl">
                    The address may be wrong, or the page has moved.
                </p>
                <Link href="/invoices" className="button mt-8">Go to your invoices</Link>
            </div>
        </main>
    );
}
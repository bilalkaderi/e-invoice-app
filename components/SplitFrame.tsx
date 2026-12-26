import StatusBars from "@/components/StatusBars";

type SplitFrameProps = {
    title: string;
    lead: string;
    children: React.ReactNode;
};

// Welcome text on the left, a form on the right. Used by sign-in, sign-up and company.
export default function SplitFrame({ title, lead, children }: SplitFrameProps) {
    return (
        <main className="page">
            <div className="frame grid lg:grid-cols-[1.1fr_1fr]">
                <div className="flex flex-col gap-6 py-8 pr-6 sm:p-10 lg:p-14">
                    <h1 className="max-w-[11ch] text-[clamp(2.5rem,6vw,4.25rem)] leading-[0.95] tracking-[-0.055em]">{title}</h1>
                    <p className="max-w-md text-xl leading-snug">{lead}</p>
                    <ol className="mt-4 hidden border-t-2 border-ink lg:block">
                        <li className="grid grid-cols-[9.5rem_1fr] items-center border-b border-line py-3.5">
                            <StatusBars status="draft" /> Write the invoice
                        </li>
                        <li className="grid grid-cols-[9.5rem_1fr] items-center border-b border-line py-3.5">
                            <StatusBars status="finalised" /> Get its number and XRechnung file
                        </li>
                        <li className="grid grid-cols-[9.5rem_1fr] items-center border-b border-line py-3.5">
                            <StatusBars status="paid" /> Tick it off when the money arrives
                        </li>
                    </ol>
                </div>
                <div className="bg-mist p-4 pb-6 sm:p-10 lg:p-14">{children}</div>
            </div>
        </main>
    );
}

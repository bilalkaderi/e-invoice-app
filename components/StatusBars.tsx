type StatusBarsProps = {
    status: "draft" | "finalised" | "paid";
};

const levels = { draft: 1, finalised: 2, paid: 3 };
const names = { draft: "Draft", finalised: "Finalised", paid: "Paid" };
const heights = ["h-[40%]", "h-[70%]", "h-full"];

// Three bars, filled up to the status: draft = 1, finalised = 2, paid = 3.
export default function StatusBars({ status }: StatusBarsProps) {
    return (
        <span className={`label inline-flex items-center gap-2 ${status === "paid" ? "text-correct" : ""}`}>
            <span aria-hidden="true" className="flex h-3.5 items-end gap-0.5">
                {heights.map((height, index) => (
                    <span key={height} className={`w-1 bg-current ${height} ${index < levels[status] ? "" : "opacity-20"}`} />
                ))}
            </span>
            {names[status]}
        </span>
    );
}

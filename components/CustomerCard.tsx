type CustomerCardProps ={
    name: string;
    city: string;
};

export default function CustomerCard({name, city}: CustomerCardProps){
    return(
        <li className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-4">
            <h3 className="text-[clamp(1.25rem,2.4vw,1.625rem)] leading-tight">{name}</h3>
            <p>{city}</p>
        </li>
    );
}

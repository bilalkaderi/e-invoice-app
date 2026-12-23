type CustomerCardProps ={
    name: string;
    city: string;
};

export default function CustomerCard({name, city}: CustomerCardProps){
    return(
        <li className="rounded-lg border p-4">
            <h3 className="text-lg font-semibold">{name}</h3>
            <p className="text-gray-600">{city}</p>
        </li>
    );
}
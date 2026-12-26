import CustomerCard from "@/components/CustomerCard";

type Customer={
  id: number;
  name: string;
  city: string;
};

type CustomerListProps ={
  customers: Customer[];
};

export default function CustomerList({ customers }: CustomerListProps){
    if (customers.length === 0) {
        return <p className="border-t-2 border-ink pt-6 text-xl">No customers yet. Add your first one to write an invoice.</p>;
    }

    return(
        <ul className="border-t-2 border-ink">
            {customers.map((customer)=>(
                <CustomerCard key={customer.id} name={customer.name} city={customer.city} />
            ))}
        </ul>
    );
}

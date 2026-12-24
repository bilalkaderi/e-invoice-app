
import CustomerCard from "@/components/CustomerCard";
import CustomerForm from "@/components/CustomerForm";

type Customer={
  id: number;
  name: string;
  city: string;
};

type CustomerListProps ={
  customers: Customer[];
};

export default function CustomerList({ customers }: CustomerListProps){
    

    return(
        <>
            <CustomerForm />
            <ul className="mt-4 space-y-3">
        {customers.map((customer)=>(
          <CustomerCard key={customer.id} name={customer.name} city={customer.city} />
        ))}
      </ul>
      </>

    );
}
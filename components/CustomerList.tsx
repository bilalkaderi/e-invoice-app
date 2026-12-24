
import CustomerCard from "@/components/CustomerCard";
import {createCustomer} from "@/app/actions";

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
            <form className="mt-4 flex gap-2"
                action={createCustomer}
                >
                <input
                    className="rounded border p-2"
                    placeholder="Customer Name"
                    name="name"
                    required
                />
                <input
                    className="rounded border p-2"
                    placeholder="City"
                    name="city"
                    required
                />
                <button className="rounded bg-blue-600 px-4 py-2 text-white">Add Customer</button>
                
            </form>
            <ul className="mt-4 space-y-3">
        {customers.map((customer)=>(
          <CustomerCard key={customer.id} name={customer.name} city={customer.city} />
        ))}
      </ul>
      </>

    );
}
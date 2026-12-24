"use client";

import {useState} from "react";
import CustomerCard from "@/components/CustomerCard";

type Customer={
  id: number;
  name: string;
  city: string;
};

const initialCustomers: Customer[] =[
  { id:1, name: "Bäckerei Sonnenschein", city: "Berlin" },
  { id:2, name: "Ali Markt", city: "Hamburg" },
  { id:3, name: "superMedia", city: "München" }
];

export default function CustomerList(){
    const[customers, setCustomers] =useState(initialCustomers);
    const [name, setName] = useState("");
    const [city, setCity] = useState("");

    return(
        <>
            <form className="mt-4 flex gap-2"
                onSubmit={(event) =>{
                    event.preventDefault();
                    setCustomers([...customers, { id: Date.now() , name:name, city: city }]);
                    setName("");
                    setCity("");
                }}
                >
                <input
                    className="rounded border p-2"
                    placeholder="Customer Name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />
                <input
                    className="rounded border p-2"
                    placeholder="City"
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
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
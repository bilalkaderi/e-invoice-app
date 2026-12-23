import CustomerCard from "@/components/CustomerCard";
type Customer={
  id: number;
  name: string;
  city: string;
};

const customers: Customer[] =[
  { id:1, name: "Bäckerei Sonnenschein", city: "Berlin" },
  { id:2, name: "Ali Markt", city: "Hamburg" },
  { id:3, name: "superMedia", city: "München" }
]

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">E-Invoice App</h1>
      <p>Welcome to the E-Invoice App! Here you can manage your electronic invoices efficiently.</p>
      <h2 className="mt-6 text-xl font-semibold">Customers</h2>
      <ul className="mt-4 space-y-3">
        {customers.map((customer)=>(
          <CustomerCard key={customer.id} name={customer.name} city={customer.city} />
        ))}
      </ul>
    </main>
  );
}
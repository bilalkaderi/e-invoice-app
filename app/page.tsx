import CustomerList from "@/components/CustomerList";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">E-Invoice App</h1>
      <p>Welcome to the E-Invoice App! Here you can manage your electronic invoices efficiently.</p>
      <h2 className="mt-6 text-xl font-semibold">Customers</h2>
      <CustomerList />
    </main>
  );
}
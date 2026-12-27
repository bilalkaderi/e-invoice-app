import Link from "next/link";
import SignInForm from "@/components/SignInForm";
import SplitFrame from "@/components/SplitFrame";
import { startDemo } from "../auth-actions";
import DemoButton from "@/components/DemoButton";

export default function SignInPage() {
  return (
    <SplitFrame title="Welcome back." lead="Sign in to write invoices, download them as XRechnung and see which ones are paid.">
      <SignInForm />
      <form action={startDemo} className="mt-8">
        <DemoButton />
      </form>
      {process.env.NODE_ENV !== "production" && (
        <p className="mt-8">New here? <Link href="/sign-up" className="text-link">Create an account</Link></p>
      )}
    </SplitFrame>
  );
}

import Link from "next/link";
import SignInForm from "@/components/SignInForm";
import SplitFrame from "@/components/SplitFrame";

export default function SignInPage() {
  return (
    <SplitFrame title="Welcome back." lead="Sign in to write invoices, download them as XRechnung and see which ones are paid.">
      <SignInForm />
      {process.env.NODE_ENV !== "production" && (
        <p className="mt-8">New here? <Link href="/sign-up" className="text-link">Create an account</Link></p>
      )}
    </SplitFrame>
  );
}

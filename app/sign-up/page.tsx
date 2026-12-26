import Link from "next/link";
import SignUpForm from "@/components/SignUpForm";
import SplitFrame from "@/components/SplitFrame";

export default function SignUpPage() {
  return (
    <SplitFrame title="Create your account." lead="It takes two steps: your login first, then your company details.">
      <SignUpForm />
      <p className="mt-8">Already have an account? <Link href="/sign-in" className="text-link">Sign in</Link></p>
    </SplitFrame>
  );
}

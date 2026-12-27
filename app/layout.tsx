import type { Metadata } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { signOut } from "@/app/auth-actions";
import NavLink from "@/components/NavLink";

const grotesk = Schibsted_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "E-Invoice App",
  description: "Create and manage electronic invoices efficiently for small businesses",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const session = await auth.api.getSession({headers: await headers()});

  return (
    <html
      lang="en"
      className={`${grotesk.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <header className="sticky top-0 z-10 flex min-h-16 items-center gap-6 border-b-2 border-ink bg-paper px-[clamp(1.25rem,4vw,2.5rem)] sm:min-h-[4.5rem]">
          <Link href="/" className="text-2xl font-extrabold tracking-[-0.045em]">E-Invoice App</Link>
          {session ? (
            <>
              {/* Phone: a black bar at the bottom of the screen. Larger screens: part of the header. */}
              <nav aria-label="Main" className="fixed inset-x-0 bottom-0 flex bg-ink px-2 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-paper sm:static sm:ml-auto sm:bg-transparent sm:p-0 sm:text-ink">
                <NavLink href="/">Customers</NavLink>
                <NavLink href="/invoices">Invoices</NavLink>
              </nav>
              <form action={signOut} className="ml-auto flex items-center gap-4 sm:ml-0 sm:border-l sm:border-line sm:pl-6">
                <span className="hidden max-w-40 truncate font-semibold md:inline">{session.user.name}</span>
                <button className="label min-h-11 underline-offset-4 hover:underline">Sign out</button>
              </form>
            </>
          ) : (
            <Link href="/sign-in" className="label ml-auto flex min-h-11 items-center underline-offset-4 hover:underline">Sign in</Link>
          )}
        </header>
        <div className={`flex flex-1 flex-col ${session ? "pb-16 sm:pb-0" : ""}`}>
          {children}
          <footer className="mt-auto border-t-2 border-ink px-[clamp(1.25rem,4vw,2.5rem)] py-4">
            <Link href="/privacy" className="text-link inline-flex min-h-11 items-center">Privacy policy</Link>
          </footer>
        </div>
      </body>
    </html>
  );
}

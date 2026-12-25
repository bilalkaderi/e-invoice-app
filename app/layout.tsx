import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { signOut } from "@/app/auth-actions";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="flex gap-4 border-b p-4">
          <Link href="/">Customers</Link>
          <Link href="/invoices">Invoices</Link>
          {session ? (
                <form action={signOut} className="ml-auto flex gap-4">
                    <span>{session.user.name}</span>
                    <button>Log out</button>
                </form>
            ) : (
                <Link href="/sign-in" className="ml-auto">Log in</Link>
            )}
        </nav>
        {children}
        </body>
    </html>
  );
}

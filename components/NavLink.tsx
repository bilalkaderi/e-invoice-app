"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
    href: string;
    children: React.ReactNode;
};

export default function NavLink({ href, children }: NavLinkProps) {
    const pathname = usePathname();
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

    return (
        <Link
            href={href}
            aria-current={active ? "page" : undefined}
            className="label flex min-h-11 flex-1 items-center justify-center px-4 transition-colors duration-150 hover:bg-blue hover:text-ink aria-[current=page]:shadow-[inset_0_-3px_0_var(--color-blue)] sm:flex-none sm:hover:bg-ink sm:hover:text-paper"
        >
            {children}
        </Link>
    );
}

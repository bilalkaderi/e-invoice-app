import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy policy | E-Invoice App",
};

const contact = {
    name: "Bilal",
    email: "bilalkaderi10@gmail.com",
};

type SectionProps = {
    title: string;
    children: React.ReactNode;
};

function Section({ title, children }: SectionProps) {
    return (
        <section className="grid gap-x-10 gap-y-3 border-t border-line py-8 lg:grid-cols-[18rem_1fr]">
            <h2 className="text-2xl">{title}</h2>
            <div className="grid max-w-2xl gap-4">{children}</div>
        </section>
    );
}

export default function PrivacyPage() {
    return (
        <main className="page">
            <h1 className="page-title">Privacy policy</h1>
            <p className="mt-6 mb-12 max-w-2xl text-xl">
                This site is a demo and a portfolio project. It processes as little personal data as possible.
            </p>

            <Section title="Who is responsible">
                <p>
                    {contact.name}: I've created this privacy policy page using claude.<br />
                    Email: {contact.email}
                </p>
            </Section>

            <Section title="Hosting">
                <p>
                    This site is hosted by Vercel Inc. in the USA. When you open a page, Vercel processes technical data
                    such as your IP address, the time, the page you opened and your browser type. This is needed to
                    deliver the site and keep it secure. The data may be processed in the USA.
                </p>
                <p>The legal basis is our legitimate interest in a working and secure site (Art. 6(1)(f) GDPR).</p>
            </Section>

            <Section title="Demo and cookie">
                <p>
                    When you open the demo, the site sets one cookie that keeps you signed in. It is valid for up to
                    7 days and is removed when you sign out. It is technically necessary, so it does not need your
                    consent (Section 25(2) TDDDG).
                </p>
                <p>
                    The demo uses a shared account with example data. You cannot create an account on this site, and what
                    you type into the forms is sent to the server but not saved. Please do not enter real personal data.
                </p>
            </Section>

            <Section title="Database">
                <p>
                    For each sign-in, the site stores a random session ID with its start and end time. It does not store
                    your IP address with it. The database is run by Neon on servers in Frankfurt, Germany.
                </p>
            </Section>

            <Section title="No tracking">
                <p>This site uses no analytics, no advertising and no tracking cookies. Fonts are loaded from this site itself.</p>
            </Section>

            <Section title="Your rights">
                <p>
                    You have the right to access, correct or delete your personal data, to restrict its processing, to
                    receive it in a portable format and to object to its processing. To use these rights, write to the
                    email address above.
                </p>
                <p>You can also complain to a data protection authority, for example the one where you live.</p>
            </Section>

            <p className="border-t border-line pt-8">Last updated: 27 December 2026</p>
        </main>
    );
}

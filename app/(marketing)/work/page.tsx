import Link from "next/link";
import { pageMetadata } from "@/app/lib/seo";
import { Badge, Container, CtaBand, Eyebrow, PageHero, SectionTitle } from "@/app/components/marketing";

export const metadata = pageMetadata({
  title: "Our Work",
  description:
    "Products and client work from Alchemify Space: Glamio booking platform, WarrantIQ, StampWallet and Bijli Unit Tracker, plus custom web, mobile and AI builds.",
  path: "/work/",
});

interface WorkItem {
  name: string;
  category: string;
  summary: string;
  href: string;
  linkLabel: string;
  status: "Live" | "On CodeCanyon";
}

const work: WorkItem[] = [
  {
    name: "Glamio",
    category: "Booking platform",
    summary:
      "Salon and barber booking: Flutter customer and staff apps with a Next.js owner admin on Supabase. No PHP server.",
    href: "/products/",
    linkLabel: "View product",
    status: "On CodeCanyon",
  },
  {
    name: "WarrantIQ",
    category: "Mobile app",
    summary:
      "Warranty and receipt tracker with AI receipt scanning, expiry reminders and one-tap claim messages. On Google Play.",
    href: "/apps/warrantiq/",
    linkLabel: "View app",
    status: "Live",
  },
  {
    name: "StampWallet",
    category: "Mobile app",
    summary:
      "Loyalty stamp-card tracker with rewards and expiry dates. No account needed, private by default.",
    href: "/apps/stampwallet/",
    linkLabel: "View app",
    status: "Live",
  },
  {
    name: "Bijli Unit Tracker",
    category: "Mobile app",
    summary:
      "Offline electricity unit tracker that warns before you cross 200 units. Free, no ads.",
    href: "/apps/bijli-unit-tracker/",
    linkLabel: "View app",
    status: "Live",
  },
];

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Our work" title="Products we have shipped.">
        <p className="mb-9 max-w-[640px] text-lg md:text-[19px] leading-relaxed text-slate-200">
          A mix of our own products and client builds across mobile, web and AI. Every one designed,
          built and shipped by the same small senior team.
        </p>
      </PageHero>

      <section>
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-10">Selected work</SectionTitle>
          <div className="grid gap-6 sm:grid-cols-2">
            {work.map((w) => (
              <Link
                key={w.name}
                href={w.href}
                className="group flex flex-col gap-3 rounded-2xl border border-brand-sand bg-white p-7 transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-brand-purple">
                    {w.category}
                  </span>
                  <Badge tone={w.status === "Live" ? "accent" : "muted"}>{w.status}</Badge>
                </div>
                <h3 className="font-heading text-2xl font-semibold text-brand-indigo">{w.name}</h3>
                <p className="leading-relaxed text-slate-600">{w.summary}</p>
                <span className="mt-auto font-semibold text-brand-purple group-hover:text-brand-purple-dark">
                  {w.linkLabel} →
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-mist">
        <Container className="py-16 md:py-20">
          <Eyebrow>Client work</Eyebrow>
          <SectionTitle className="mb-4">Building under NDA for agencies and businesses</SectionTitle>
          <p className="max-w-[680px] text-lg leading-relaxed text-slate-600">
            Much of our client work stays private under NDA and white-label. If you want references for
            your industry, ask on a call and we will share what we can.
          </p>
        </Container>
      </section>

      <CtaBand
        title="Want work like this for your business?"
        buttonLabel="Get a quote"
        href="/contact/"
      />
    </>
  );
}
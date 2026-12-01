import { pageMetadata } from "@/app/lib/seo";
import { site } from "@/app/lib/site";
import { ServicesScreen, StaffScreen, TimeScreen } from "@/app/components/GlamioScreens";
import { ProductGrid } from "@/app/components/ProductGrid";
import {
  ButtonLink,
  Card,
  Container,
  CtaBand,
  Eyebrow,
  PageHero,
  SectionTitle,
} from "@/app/components/marketing";

export const metadata = pageMetadata({
  title: "Products: Ready-to-Launch Software",
  description:
    "Browse ready-to-launch software from Alchemify Space: Glamio booking app, WarrantIQ, StampWallet and more. Buy the source or have us brand and launch it.",
  path: "/products/",
});

const GLAMIO_DEMO_URL = "/products/glamio/demo/";
const GLAMIO_DOCS_URL = "/products/glamio/docs/";
const GLAMIO_CODECANYON_URL =
  "https://codecanyon.net/item/glamio-salon-and-barber-booking-app-with-admin-panel/65921144";

const roles = [
  {
    title: "Customer app",
    items: [
      "Browse services without signing in",
      "Book one or more services with any stylist",
      "Live free times, no double bookings",
      "Reschedule and cancel within your rules",
      "Reminders 24 h and 1 h before",
    ],
  },
  {
    title: "Staff app",
    items: [
      "Day and week schedule that updates live",
      "Customer details with tap to call",
      "Mark completed or no-show",
      "Add walk-in bookings",
      "Push alerts for new and moved bookings",
    ],
  },
  {
    title: "Owner web admin",
    items: [
      "Dashboard: bookings, revenue, no-show rate",
      "Calendar with a column per staff member",
      "Services, categories, staff and hours",
      "Time off and holiday closures",
      "Phone and walk-in bookings for guests",
    ],
  },
];

const reasons = [
  { title: "No server to host", text: "Supabase only. No PHP install wizard, no shared-hosting errors." },
  { title: "No licence lock", text: "No purchase-code check that breaks your app when a server goes down." },
  { title: "Kept up to date", text: "Latest stable Flutter on every release, with a public changelog." },
  { title: "Replies within 24 hours", text: "Support from the developer who wrote the code." },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero eyebrow="Products" title="Ready-to-launch software.">
        <p className="mb-9 max-w-[640px] text-lg md:text-[19px] leading-relaxed text-slate-200">
          Full source code for tested products on one engine. Buy the code as-is, or have us brand and
          launch it for you.
        </p>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="#catalogue">Browse products</ButtonLink>
          <ButtonLink href="/contact/" variant="outline-light">
            Need it customised?
          </ButtonLink>
        </div>
      </PageHero>

      <section id="catalogue" className="scroll-mt-20">
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-3">Product catalogue</SectionTitle>
          <p className="mb-10 max-w-[640px] text-lg text-slate-600">
            Filter by category. Live products are ready to buy now; planned ones open for pre-order.
          </p>
          <ProductGrid />
        </Container>
      </section>

      <section id="glamio" className="scroll-mt-20 bg-brand-indigo text-white">
        <Container className="py-20 md:py-[88px] flex flex-wrap items-center gap-14">
          <div className="flex-[1_1_520px] min-w-0">
            <Eyebrow onDark>Glamio · Flutter + Supabase</Eyebrow>
            <h2 className="mb-5 font-heading text-3xl md:text-5xl leading-[1.1] font-semibold">
              The salon booking app with no PHP server to babysit.
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-slate-200">
              Android and iOS apps for customers and staff, a web admin for the owner, all running on
              Supabase. Set up in minutes, not days.
            </p>
            <div className="flex flex-wrap gap-4">
              <ButtonLink href={GLAMIO_DEMO_URL} staticPage>
                Try the live demo
              </ButtonLink>
              <ButtonLink href={GLAMIO_DOCS_URL} variant="outline-light" staticPage>
                Read the documentation
              </ButtonLink>
              <ButtonLink href="/contact/" variant="outline-light">
                Need it customised?
              </ButtonLink>
            </div>
            <p className="mt-5 text-sm text-slate-300">
              The demo has one-tap logins for customer, staff and owner. Demo data resets every night.
            </p>
          </div>
          <div className="flex-[1_1_420px] min-w-0 grid grid-cols-2 sm:grid-cols-3 gap-4 text-slate-200" aria-hidden="true">
            <ServicesScreen />
            <TimeScreen className="mt-8" />
            <StaffScreen className="hidden sm:block" />
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-10">Everything a salon runs on</SectionTitle>
          <div className="grid gap-6 md:grid-cols-3">
            {roles.map((r) => (
              <div key={r.title} className="rounded-2xl border border-brand-sand p-7">
                <h3 className="mb-4 font-heading text-[22px] font-semibold text-brand-indigo">{r.title}</h3>
                <ul className="list-disc pl-5 leading-loose text-slate-700">
                  {r.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-mist">
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-10">Why buyers pick Glamio</SectionTitle>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-brand-sand bg-white p-6">
                <p className="mb-2 font-semibold text-brand-indigo">{r.title}</p>
                <p className="leading-relaxed text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-3">Ways to get Glamio</SectionTitle>
          <p className="mb-10 text-lg text-slate-600">Same code in every option. You choose how much we do.</p>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <h3 className="font-heading text-[22px] font-semibold text-brand-indigo">Source code</h3>
              <p className="text-3xl font-bold">$59</p>
              <p className="leading-relaxed text-slate-600">
                Regular licence on CodeCanyon. Full source, docs, setup video and 6 months of support.
              </p>
              <ButtonLink href={GLAMIO_CODECANYON_URL} variant="outline" className="mt-auto">
                Buy on CodeCanyon
              </ButtonLink>
            </Card>
            <Card highlight>
              <h3 className="font-heading text-[22px] font-semibold text-brand-indigo">Branded for you</h3>
              <p className="text-3xl font-bold">from $1,500</p>
              <p className="leading-relaxed text-slate-600">
                Your name, logo, colours and services set up, then published to Google Play and the App
                Store.
              </p>
              <ButtonLink href="/contact/" className="mt-auto">
                Get a quote
              </ButtonLink>
            </Card>
            <Card>
              <h3 className="font-heading text-[22px] font-semibold text-brand-indigo">Custom features</h3>
              <p className="text-3xl font-bold">Quoted</p>
              <p className="leading-relaxed text-slate-600">
                Online payments, multi-location, loyalty or an AI booking assistant, added to your copy.
              </p>
              <ButtonLink href="/contact/" variant="outline" className="mt-auto">
                Describe what you need
              </ButtonLink>
            </Card>
          </div>
        </Container>
      </section>

      <section className="bg-brand-indigo text-white">
        <Container className="py-16 grid gap-10 md:grid-cols-[2fr_1fr]">
          <div>
            <p className="mb-2 text-lg font-semibold">Built with</p>
            <p className="leading-relaxed text-slate-200">
              Flutter · Riverpod · go_router · Supabase (Auth, Postgres with row-level security, Edge
              Functions, Realtime) · Firebase Cloud Messaging · Next.js admin
            </p>
          </div>
          <div>
            <p className="mb-2 text-lg font-semibold">Product support</p>
            <p className="mb-2 leading-relaxed text-slate-200">Bought Glamio? Write to us, we reply within 24 hours.</p>
            <a href={`mailto:${site.supportEmail}`} className="font-semibold text-brand-cyan hover:text-white">
              {site.supportEmail}
            </a>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Want a product branded and launched for you?"
        buttonLabel="Get a quote"
        href="/contact/"
      />
    </>
  );
}
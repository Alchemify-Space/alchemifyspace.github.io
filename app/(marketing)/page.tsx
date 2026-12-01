import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/app/lib/seo";
import {
  BadgeCheck,
  Check,
  Clock,
  FileText,
  Landmark,
  LockKeyhole,
  Quote,
} from "lucide-react";
import {
  ArrowLink,
  Badge,
  ButtonLink,
  Card,
  Container,
  CtaBand,
  Eyebrow,
  SectionHeader,
  SectionTitle,
} from "@/app/components/marketing";
import { site } from "@/app/lib/site";
import { industries, services } from "@/app/lib/services";
import { JsonLd } from "@/app/components/JsonLd";
import { OwnerScreen, StaffScreen } from "@/app/components/GlamioScreens";
import { StudioVisual } from "@/app/components/StudioVisual";

export const metadata = pageMetadata({
  title: "Alchemify Space | Full-Stack Software Development Company",
  absoluteTitle: true,
  description:
    "Software development company building web, mobile, backend, ecommerce, AI and cloud products. Flutter, Next.js, Supabase and AI. Fixed scope, worldwide delivery.",
  path: "/",
});

// Fill these in as real projects and quotes come in. Empty lists hide their section.
const shippedApps: { name: string; summary: string; href: string; linkLabel: string }[] = [];
const testimonials: { quote: string; name: string; role: string }[] = [];

const trustFacts = [
  { icon: Landmark, label: "Registered company", detail: "Incorporated with SECP" },
  { icon: BadgeCheck, label: "Verified developer", detail: "Google Play organisation account" },
  { icon: LockKeyhole, label: "NDA and white-label", detail: "Your brand, your client" },
  { icon: FileText, label: "Fixed, written quotes", detail: "Scope and milestones up front" },
  { icon: Clock, label: "4+ hours overlap", detail: "With UK and EU working days" },
];

const principles = [
  {
    title: "You talk to the engineer",
    text: "No account managers or hand-offs. The person on your call is the person writing your code.",
  },
  {
    title: "Your code, from day one",
    text: "Work lives in your repository. Once paid, you own all of it, with handover docs included.",
  },
  {
    title: "No surprises on price",
    text: "A fixed quote with milestones in writing. A small paid trial task first if you prefer.",
  },
];

const featuredProducts = [
  {
    name: "Glamio",
    category: "Booking platform",
    text: "Salon and barber booking: customer app, staff app and owner admin on Supabase.",
    href: "/products/",
    badge: "On CodeCanyon",
  },
  {
    name: "WarrantIQ",
    category: "Mobile app",
    text: "Warranty and receipt tracker with AI scanning and expiry reminders.",
    href: "/apps/warrantiq/",
    badge: "Live",
  },
  {
    name: "StampWallet",
    category: "Mobile app",
    text: "Loyalty stamp-card tracker with rewards and expiry, no account needed.",
    href: "/apps/stampwallet/",
    badge: "Live",
  },
];

const steps = [
  { title: "20-minute call", text: "You tell us the goal. We tell you honestly if we are the right fit." },
  { title: "Fixed quote", text: "Scope, milestones and price in writing. Small trial task first if you prefer." },
  { title: "Build in the open", text: "Code in your repo, a written update every week, test builds as we go." },
  { title: "Launch and support", text: "Store release, handover docs, and a support period agreed up front." },
];

const stack = [
  "Flutter and Dart",
  "React Native",
  "Next.js and React",
  "Node.js and Laravel",
  "Supabase and Firebase",
  "Postgres",
  "Claude and OpenAI APIs",
  "AWS and Docker",
  "App Store and Google Play release",
];

const faqs = [
  {
    q: "What kind of software do you build?",
    a: "Web apps, mobile apps, backends and APIs, ecommerce, AI features, cloud/DevOps and custom CRM or ERP platforms. One team covers the whole build.",
  },
  {
    q: "Will our client know you exist?",
    a: "Only if you want them to. We sign your NDA, work under your brand and never contact your client directly.",
  },
  { q: "Who owns the code?", a: "You do, once paid. It lives in your repository from day one." },
  {
    q: "How do payments work?",
    a: "Milestone payments for projects, monthly for retainers. We invoice as a registered company.",
  },
  {
    q: "What time zone do you work in?",
    a: "Pakistan (UTC+5). We keep at least 4 hours of overlap with your working day.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: site.url,
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-glow text-white">
        <div aria-hidden="true" className="bg-grid-fine pointer-events-none absolute inset-0" />
        <Container className="relative pt-20 pb-24 md:pt-28 md:pb-32 grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="fade-up min-w-0">
            <Eyebrow onDark>Software development company</Eyebrow>
            <h1 className="mb-8 font-heading text-[44px] sm:text-[56px] lg:text-[72px] leading-[1.02] font-medium tracking-[-0.025em]">
              Software, crafted with care and{" "}
              <em className="text-gold-gradient pr-1">built to ship.</em>
            </h1>
            <p className="mb-10 max-w-[560px] text-lg md:text-[19px] leading-relaxed text-slate-300">
              Web, mobile, backend, ecommerce, AI and cloud. We design, build and launch digital
              products for businesses and agencies worldwide, with a fixed scope and a written quote.
            </p>
            <div className="flex flex-wrap gap-4">
              <ButtonLink href="/contact/">Get a quote</ButtonLink>
              <ButtonLink href="/work/" variant="outline-light">
                See our work
              </ButtonLink>
            </div>
            <p className="mt-10 flex items-center gap-2.5 text-sm text-slate-400">
              <BadgeCheck className="h-4 w-4 text-brand-gold" aria-hidden="true" />
              {site.legalName} · SECP CUIN {site.secpCuin}
            </p>
          </div>

          <StudioVisual className="fade-up-delay" />
        </Container>
      </section>

      {/* Credentials */}
      <section aria-label="Company credentials" className="border-b border-brand-sand bg-white">
        <Container className="grid gap-px overflow-hidden py-3 sm:py-0 sm:grid-cols-2 lg:grid-cols-5">
          {trustFacts.map(({ icon: Icon, label, detail }) => (
            <div key={label} className="flex items-start gap-3.5 py-4 sm:py-6 lg:py-7 lg:px-5 first:lg:pl-0">
              <Icon className="mt-0.5 h-5 w-5 flex-none text-brand-gold-deep" aria-hidden="true" />
              <div>
                <p className="text-[15px] font-semibold text-brand-indigo">{label}</p>
                <p className="text-[13px] text-slate-500">{detail}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      {/* Services */}
      <section id="services">
        <Container className="py-24 md:py-32">
          <SectionHeader
            eyebrow="What we do"
              title="End-to-end engineering, one accountable team."
              lead="Pick a single service or hand us the whole product. Either way, one team owns the result."
          />
          <div className="grid gap-px overflow-hidden rounded-[24px] border border-brand-sand bg-brand-sand sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}/`}
                  className="group relative flex flex-col gap-4 bg-white p-8 transition-colors duration-300 hover:bg-brand-ivory"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-brand-sand bg-brand-ivory text-brand-purple transition-colors duration-300 group-hover:border-brand-gold group-hover:bg-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-sm italic text-slate-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-2 font-heading text-[22px] leading-snug font-medium text-brand-indigo">{s.name}</h3>
                  <p className="text-[15px] leading-relaxed text-slate-600">{s.short}</p>
                  <span className="mt-auto pt-2 text-sm font-semibold text-brand-purple">
                    Explore{" "}
                    <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Principles */}
      <section className="bg-brand-mist">
        <Container className="py-24 md:py-32 grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            className="mb-0"
            eyebrow="Why clients trust us"
            title="Small enough to care. Serious enough to deliver."
            lead="We run every project the way we would want ours run: in the open, in writing, and with the code in your hands."
          />
          <div className="flex flex-col">
            {principles.map((p, i) => (
              <div key={p.title} className="flex gap-8 border-t border-brand-sand py-8 last:border-b">
                <span className="font-heading text-[40px] leading-none italic text-brand-gold-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="mb-2 font-heading text-2xl font-medium text-brand-indigo">{p.title}</h3>
                  <p className="text-[17px] leading-relaxed text-slate-600">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured products */}
      <section>
        <Container className="py-24 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader
              eyebrow="Proof, not promises"
              title="Products we have shipped."
              lead="Our own software, live in the stores and on the market, built on the same engine we use for clients."
            />
            <ArrowLink href="/work/" className="mb-14">
              All work
            </ArrowLink>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredProducts.map((p) => (
              <Card key={p.name}>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{p.category}</p>
                  <Badge>{p.badge}</Badge>
                </div>
                <h3 className="mt-6 font-heading text-[30px] font-medium text-brand-indigo">{p.name}</h3>
                <p className="leading-relaxed text-slate-600">{p.text}</p>
                <ArrowLink href={p.href} className="mt-auto pt-4">
                  View {p.name}
                </ArrowLink>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Glamio spotlight */}
      <section className="relative overflow-hidden bg-navy-glow text-white">
        <div aria-hidden="true" className="bg-grid-fine pointer-events-none absolute inset-0" />
        <Container className="relative py-24 md:py-32 flex flex-wrap items-center gap-16">
          <div className="flex-[1_1_480px] min-w-0">
            <Eyebrow onDark>Featured product</Eyebrow>
            <SectionTitle onDark className="mb-5">
              Glamio: salon and barber booking.
            </SectionTitle>
            <p className="mb-8 text-lg leading-relaxed text-slate-300">
              A complete booking system we built and run ourselves: customer app, staff app and owner
              admin. It is the same engine we use for client projects.
            </p>
            <ul className="mb-10 grid gap-x-8 gap-y-4 text-slate-200 sm:grid-cols-2">
              {[
                "Live free-time booking, no double bookings",
                "Staff schedules that update live",
                "Walk-in and phone bookings",
                "Push reminders 24 h and 1 h before",
                "Owner dashboard and calendar",
                "Set up in minutes on Supabase",
              ].map((f) => (
                <li key={f} className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 flex-none text-brand-gold" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4">
              <ButtonLink href="/products/">View Glamio</ButtonLink>
              <ButtonLink href="/contact/" variant="outline-light">
                Need it customised?
              </ButtonLink>
            </div>
          </div>
          <div className="flex-[1_1_400px] min-w-0 grid grid-cols-2 gap-6 text-slate-300" aria-hidden="true">
            <StaffScreen className="w-full max-w-[230px] justify-self-end" />
            <OwnerScreen className="mt-14 w-full max-w-[230px]" />
          </div>
        </Container>

        {shippedApps.length > 0 && (
          <Container className="relative pb-24 md:pb-32">
            <h3 className="mb-6 font-heading text-2xl font-medium">Apps we have shipped</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shippedApps.map((app) => (
                <div key={app.name} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <p className="mb-2 font-semibold">{app.name}</p>
                  <p className="mb-4 leading-normal text-slate-300">{app.summary}</p>
                  <a href={app.href} className="text-sm font-semibold text-brand-gold">
                    {app.linkLabel} →
                  </a>
                </div>
              ))}
            </div>
          </Container>
        )}
      </section>

      {/* Process */}
      <section>
        <Container className="py-24 md:py-32">
          <SectionHeader
            eyebrow="How we work"
            title="A clear path from first call to launch."
            lead="Four steps, agreed in writing before any work starts."
          />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="relative border-t border-brand-sand pt-8">
                <span aria-hidden="true" className="absolute -top-px left-0 h-px w-14 bg-brand-gold" />
                <p className="mb-4 font-heading text-[15px] italic text-brand-gold-deep">
                  Step {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mb-3 font-heading text-[22px] font-medium text-brand-indigo">{s.title}</h3>
                <p className="leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Stack and industries */}
      <section className="bg-brand-mist">
        <Container className="py-24 md:py-32 grid gap-16 lg:grid-cols-2">
          <div>
            <Eyebrow>Technology</Eyebrow>
            <h2 className="mb-4 font-heading text-[32px] md:text-[38px] leading-tight font-medium text-brand-indigo">
              The stack we build with
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-slate-600">
              Modern tools, proven in production across our own products and client work.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-brand-sand bg-white px-4 py-2 text-[14.5px] text-slate-700"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>Industries</Eyebrow>
            <h2 className="mb-4 font-heading text-[32px] md:text-[38px] leading-tight font-medium text-brand-indigo">
              Industries we serve
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-slate-600">
              Domain knowledge that shortens the learning curve on your project.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {industries.map((i) => (
                <span
                  key={i}
                  className="rounded-full border border-brand-sand bg-white px-4 py-2 text-[14.5px] text-slate-700"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Founder */}
      <section id="about">
        <Container className="py-24 md:py-32 grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
          <figure className="relative mx-auto w-full max-w-[480px]">
            <div aria-hidden="true" className="absolute -bottom-4 -right-4 h-full w-full rounded-[28px] border border-brand-gold/50" />
            <Image
              src={site.founder.deskPhoto}
              alt={`${site.founder.name} at work in the ${site.name} office`}
              width={760}
              height={600}
              sizes="(min-width: 1024px) 480px, 90vw"
              className="relative aspect-[760/600] w-full rounded-[28px] object-cover"
            />
          </figure>
          <div className="min-w-0">
            <Eyebrow>Who you work with</Eyebrow>
            <Quote className="mb-6 h-10 w-10 text-brand-gold" aria-hidden="true" />
            <blockquote className="mb-8 font-heading text-[28px] md:text-[36px] leading-[1.25] italic text-brand-indigo">
              You talk to the person who writes the code. No account managers, no hand-offs, and no
              surprises on the invoice.
            </blockquote>
            <p className="mb-1 font-semibold text-brand-indigo">{site.founder.name}</p>
            <p className="mb-6 text-slate-600">
              {site.founder.role}. Builds Flutter apps, Next.js platforms, Supabase backends and AI
              features, and shares how on the {site.name} YouTube channel.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <ArrowLink href="/about/">About the company</ArrowLink>
              <a
                href={site.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-brand-purple hover:text-brand-purple-dark"
              >
                Watch us build on YouTube →
              </a>
            </div>
          </div>
        </Container>
      </section>

      {testimonials.length > 0 && (
        <section className="bg-brand-mist">
          <Container className="py-24 md:py-32">
            <SectionHeader eyebrow="Clients" title="What clients say" />
            <div className="grid gap-6 md:grid-cols-2">
              {testimonials.map((t) => (
                <figure key={t.name} className="rounded-[20px] border border-brand-sand bg-white p-9">
                  <blockquote className="mb-6 font-heading text-xl leading-relaxed italic text-brand-indigo">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="text-sm text-slate-600">
                    {t.name}, {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-brand-mist">
        <Container className="py-24 md:py-32 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeader
              className="mb-6"
              eyebrow="FAQ"
              title="Common questions"
              lead="Straight answers before you get in touch."
            />
            <ArrowLink href="/faq/">More questions</ArrowLink>
          </div>
          <div>
            {faqs.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group border-t border-brand-sand py-6 last:border-b"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-heading text-xl font-medium text-brand-indigo [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-full border border-brand-sand text-lg text-brand-purple transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-[600px] leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title="Have a project in mind? Let's scope it." buttonLabel="Get a quote" href="/contact/" />
    </>
  );
}

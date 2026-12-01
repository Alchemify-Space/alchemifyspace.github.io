import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/app/lib/seo";
import { ArrowRight, Check } from "lucide-react";
import {
  ButtonLink,
  Card,
  Container,
  CtaBand,
  Eyebrow,
  SectionTitle,
} from "@/app/components/marketing";
import { site } from "@/app/lib/site";
import { industries, services } from "@/app/lib/services";
import { JsonLd } from "@/app/components/JsonLd";
import { OwnerScreen, StaffScreen } from "@/app/components/GlamioScreens";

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
  "Registered software company",
  "Verified Google Play developer",
  "NDA and white-label friendly",
  "Fixed scope and written quotes",
  "4+ hours overlap with UK and EU",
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
      <section className="bg-brand-indigo text-white">
        <Container className="py-20 md:py-24 flex flex-wrap items-center gap-16">
          <div className="flex-[1_1_520px] min-w-0">
            <Eyebrow onDark>{site.tagline}</Eyebrow>
            <h1 className="font-heading text-4xl md:text-[56px] leading-[1.05] font-bold mb-6">
              A software development company that ships.
            </h1>
            <p className="mb-9 max-w-[580px] text-lg md:text-[19px] leading-relaxed text-slate-200">
              Web, mobile, backend, ecommerce, AI and cloud. We design, build and launch digital
              products for businesses and agencies worldwide, with a fixed scope and a written quote.
            </p>
            <div className="flex flex-wrap gap-4">
              <ButtonLink href="/contact/">Get a quote</ButtonLink>
              <ButtonLink href="/work/" variant="outline-light">
                See our work
              </ButtonLink>
            </div>
          </div>
          <PhoneMockup />
        </Container>
      </section>

      {/* Trust strip */}
      <section aria-label="Company facts" className="border-b border-slate-200 bg-brand-mist">
        <Container className="py-6 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-5 text-sm font-medium text-slate-700">
          {trustFacts.map((fact) => (
            <span key={fact}>{fact}</span>
          ))}
        </Container>
      </section>

      {/* Services */}
      <section id="services">
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-3">What we do</SectionTitle>
          <p className="mb-12 max-w-[660px] text-lg text-slate-600">
            End-to-end engineering, one accountable team. Pick a single service or hand us the whole
            product.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}/`}
                  className="group flex flex-col gap-3.5 rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint text-brand-purple">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-bold text-brand-indigo">{s.name}</h3>
                  <p className="text-[15px] leading-relaxed text-slate-600">{s.short}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-brand-purple group-hover:text-brand-purple-dark">
                    Explore <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Featured products */}
      <section className="bg-brand-mist">
        <Container className="py-20 md:py-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionTitle className="mb-3">Products we have shipped</SectionTitle>
              <p className="max-w-[620px] text-lg text-slate-600">
                Our own ready-to-launch software, built on the same engine we use for clients.
              </p>
            </div>
            <Link
              href="/work/"
              className="inline-flex items-center gap-1.5 font-semibold text-brand-purple hover:text-brand-purple-dark"
            >
              All work <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredProducts.map((p) => (
              <Card key={p.name}>
                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-brand-purple">
                  {p.category}
                </p>
                <span className="self-start rounded-full bg-brand-tint px-2.5 py-1 text-xs font-semibold text-brand-purple-dark">
                  {p.badge}
                </span>
                <h3 className="font-heading text-2xl font-bold text-brand-indigo">{p.name}</h3>
                <p className="leading-relaxed text-slate-600">{p.text}</p>
                <Link
                  href={p.href}
                  className="mt-auto inline-flex items-center gap-1.5 font-semibold text-brand-purple hover:text-brand-purple-dark"
                >
                  View <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section>
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-3">Industries we serve</SectionTitle>
          <p className="mb-10 max-w-[640px] text-lg text-slate-600">
            Domain knowledge that shortens the learning curve on your project.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {industries.map((i) => (
              <span
                key={i}
                className="rounded-full border border-slate-300 px-4 py-2 text-[15px] text-slate-700"
              >
                {i}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* Glamio spotlight */}
      <section className="bg-brand-mist">
        <Container className="py-20 md:py-24 flex flex-wrap items-center gap-14">
          <div className="flex-[1_1_480px] min-w-0">
            <Eyebrow>Featured product</Eyebrow>
            <SectionTitle className="mb-4">Glamio: salon and barber booking</SectionTitle>
            <p className="mb-6 text-lg leading-relaxed text-slate-600">
              A complete booking system we built and run ourselves: customer app, staff app and owner
              admin. It is the same engine we use for client projects.
            </p>
            <ul className="mb-8 grid gap-x-6 gap-y-3 text-slate-700 sm:grid-cols-2">
              {[
                "Live free-time booking, no double bookings",
                "Staff schedules that update live",
                "Walk-in and phone bookings",
                "Push reminders 24 h and 1 h before",
                "Owner dashboard and calendar",
                "Set up in minutes on Supabase",
              ].map((f) => (
                <li key={f} className="flex gap-2">
                  <Check className="mt-0.5 h-5 w-5 flex-none text-brand-purple" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4">
              <ButtonLink href="/products/" variant="indigo">
                View Glamio
              </ButtonLink>
              <ButtonLink href="/contact/" variant="outline">
                Need it customised?
              </ButtonLink>
            </div>
          </div>
          <div className="flex-[1_1_400px] min-w-0 grid grid-cols-2 gap-6 text-slate-600" aria-hidden="true">
            <StaffScreen className="w-full max-w-[230px] justify-self-end" />
            <OwnerScreen className="mt-12 w-full max-w-[230px]" />
          </div>
        </Container>

        {shippedApps.length > 0 && (
          <Container className="pb-20 md:pb-24">
            <h3 className="mb-6 font-heading text-2xl font-bold text-brand-indigo">Apps we have shipped</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shippedApps.map((app) => (
                <div key={app.name} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <p className="mb-2 font-semibold text-brand-indigo">{app.name}</p>
                  <p className="mb-4 leading-normal text-slate-600">{app.summary}</p>
                  <a href={app.href} className="text-sm font-semibold text-brand-purple hover:text-brand-purple-dark">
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
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-12">How a project runs</SectionTitle>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-[3px] border-brand-gold pt-5">
                <p className="mb-2 font-heading text-[15px] font-semibold text-brand-purple">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mb-2 text-xl font-semibold text-brand-indigo">{s.title}</h3>
                <p className="leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Stack */}
      <section className="bg-brand-indigo text-white">
        <Container className="py-16 md:py-[72px] flex flex-wrap items-center justify-between gap-8">
          <div className="flex-[1_1_480px] min-w-0">
            <h2 className="mb-3 font-heading text-3xl font-bold">The stack we build with</h2>
            <p className="leading-relaxed text-slate-200">
              Modern tools, proven in production across our own products and client work.
            </p>
          </div>
          <div className="flex-[1_1_480px] flex flex-wrap gap-2.5">
            {stack.map((s) => (
              <span key={s} className="rounded-full border border-brand-chip px-4 py-2 text-[15px]">
                {s}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* About */}
      <section id="about">
        <Container className="py-20 md:py-24 flex flex-wrap items-center gap-14">
          <div className="relative flex-[0_1_380px] min-w-0">
            <Image
              src="/images/inner/web-developer.svg"
              alt="Illustration of a software developer at work"
              width={960}
              height={758}
              priority
              className="w-full h-auto"
            />
          </div>
          <div className="flex-[1_1_480px] min-w-0">
            <Eyebrow>Who you work with</Eyebrow>
            <SectionTitle className="mb-4">Javeed Ishaq, founder and lead developer</SectionTitle>
            <p className="mb-4 text-lg leading-relaxed text-slate-700">
              Javeed builds Flutter apps, Next.js web platforms, Supabase backends and AI features, and
              shares how on the Alchemify Space YouTube channel.
            </p>
            <p className="mb-6 text-lg leading-relaxed text-slate-700">
              You talk to the person who writes the code. No account managers, no hand-offs.
            </p>
            <a
              href={site.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-brand-purple hover:text-brand-purple-dark"
            >
              Watch us build on YouTube <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Container>
      </section>

      {testimonials.length > 0 && (
        <section className="bg-brand-mist">
          <Container className="py-20 md:py-24">
            <SectionTitle className="mb-10">What clients say</SectionTitle>
            <div className="grid gap-6 md:grid-cols-2">
              {testimonials.map((t) => (
                <figure key={t.name} className="rounded-2xl border border-slate-200 bg-white p-7">
                  <blockquote className="mb-5 text-[17px] leading-relaxed text-slate-700">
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
      <section className={testimonials.length > 0 ? "" : "bg-brand-mist"}>
        <Container className="max-w-[880px] py-20 md:py-24">
          <SectionTitle className="mb-8">Common questions</SectionTitle>
          <div>
            {faqs.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className={`border-t border-slate-200 py-5 ${i === faqs.length - 1 ? "border-b" : ""}`}
              >
                <summary className="cursor-pointer text-lg font-semibold text-brand-indigo">{f.q}</summary>
                <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
          <Link href="/faq/" className="mt-6 inline-block font-semibold text-brand-purple hover:text-brand-purple-dark">
            More questions →
          </Link>
        </Container>
      </section>

      <CtaBand title="Have a project in mind? Let's scope it." buttonLabel="Get a quote" href="/contact/" />
    </>
  );
}

function PhoneMockup() {
  return (
    <div className="hidden sm:flex flex-[0_1_320px] justify-center" aria-hidden="true">
      <div className="w-[300px] rounded-[44px] bg-brand-ink p-3">
        <div className="flex flex-col gap-3.5 rounded-[34px] bg-white px-5 py-7 text-slate-900">
          <p className="text-xs text-slate-600">Book at</p>
          <p className="-mt-2.5 font-heading text-[22px] font-bold text-brand-indigo">Studio Nine</p>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between rounded-xl border-[1.5px] border-brand-gold bg-brand-tint p-3">
              <span className="font-semibold">Skin fade</span>
              <span className="text-slate-600">45 min</span>
            </div>
            <div className="flex justify-between rounded-xl border border-slate-200 p-3">
              <span className="font-semibold">Beard trim</span>
              <span className="text-slate-600">20 min</span>
            </div>
          </div>
          <p className="mt-1.5 text-[13px] font-semibold">Saturday, 14 Nov</p>
          <div className="grid grid-cols-3 gap-2 text-center text-[13px]">
            <span className="rounded-lg border border-slate-200 py-2">10:00</span>
            <span className="rounded-lg bg-brand-indigo py-2 text-white">14:30</span>
            <span className="rounded-lg border border-slate-200 py-2">16:00</span>
          </div>
          <div className="mt-1.5 rounded-xl bg-brand-mist p-3 text-[13px] leading-normal">
            <p className="mb-1 font-semibold text-brand-indigo">AI assistant</p>
            <p className="text-slate-700">&ldquo;Ali is free at 14:30 for a skin fade. Book it?&rdquo;</p>
          </div>
          <div className="mt-2 rounded-xl bg-brand-gold p-3.5 text-center text-[15px] font-semibold text-brand-indigo">
            Confirm booking
          </div>
        </div>
      </div>
    </div>
  );
}
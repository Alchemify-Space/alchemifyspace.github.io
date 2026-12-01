import { pageMetadata } from "@/app/lib/seo";
import { site } from "@/app/lib/site";
import { JsonLd } from "@/app/components/JsonLd";
import {
  Badge,
  ButtonLink,
  Card,
  CheckList,
  Container,
  CtaBand,
  PageHero,
  SectionTitle,
} from "@/app/components/marketing";

export const metadata = pageMetadata({
  title: "Hire Us",
  description:
    "Hire Alchemify Space for your software project. Three engagement models: fixed-scope project, dedicated team, or time and materials. Senior engineers, worldwide delivery.",
  path: "/hire-us/",
});

const models = [
  {
    title: "Fixed-scope project",
    best: "Best for defined products and MVPs",
    price: "Quoted",
    unit: " per scope",
    text: "A clear scope, a fixed price and a delivery date agreed up front. You approve milestones as we ship them.",
    points: [
      "Detailed proposal and timeline",
      "Milestone-based payments",
      "Warranty period after launch",
    ],
    cta: "Request a quote",
    highlight: false,
  },
  {
    title: "Dedicated team",
    best: "Best for growing products",
    price: "Monthly",
    unit: " retainer",
    text: "Your own designers, developers and QA working only on your roadmap, managed by you or by our delivery lead.",
    points: [
      "Hand-picked senior engineers",
      "Scale the team up or down monthly",
      "Daily stand-ups in your time zone",
    ],
    cta: "Reserve capacity",
    highlight: true,
  },
  {
    title: "Time and materials",
    best: "Best for evolving requirements",
    price: "Hourly",
    unit: " rate",
    text: "Pay for the hours used while priorities change. Ideal for research, prototypes and continuous improvement.",
    points: [
      "Transparent weekly timesheets",
      "Re-prioritise every sprint",
      "No long-term lock-in",
    ],
    cta: "Discuss this model",
    highlight: false,
  },
];

const promise = [
  "Senior engineers on every project, no hand-offs to juniors.",
  "Fixed scope and transparent pricing in writing.",
  "Code in your repository from the first commit.",
  "Post-launch support built into every plan.",
  "Time-zone friendly, at least 4 hours of overlap.",
];

export default function HireUsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Software development engagement",
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed: ["GB", "EU", "US", "AE", "AU", "PK"],
        }}
      />
      <PageHero eyebrow="Hire us" title="Pick the engagement that fits your stage.">
        <p className="mb-9 max-w-[640px] text-lg md:text-[19px] leading-relaxed text-slate-200">
          Not sure which one suits you? Tell us about the project and we will recommend the most
          cost-effective option after a short call.
        </p>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/contact/">Book a 20-minute call</ButtonLink>
          <ButtonLink href="/work/" variant="outline-light">
            See our work
          </ButtonLink>
        </div>
      </PageHero>

      <section>
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-3">Three ways to engage</SectionTitle>
          <p className="mb-10 max-w-[640px] text-lg text-slate-600">
            Start with a fixed scope, grow into a dedicated team, or keep it flexible by the hour.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {models.map((m) => (
              <Card key={m.title} highlight={m.highlight}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-2xl font-semibold text-brand-indigo">{m.title}</h3>
                  {m.highlight && <Badge>Most chosen</Badge>}
                </div>
                <p className="text-sm font-medium text-slate-600">{m.best}</p>
                <p className="text-2xl font-bold text-slate-900">
                  {m.price}
                  <span className="text-base font-medium text-slate-600">{m.unit}</span>
                </p>
                <p className="leading-relaxed text-slate-600">{m.text}</p>
                <ul className="flex flex-col gap-2 text-[15px] text-slate-700">
                  {m.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand-purple" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/contact/" variant={m.highlight ? "gold" : "outline"} className="mt-auto">
                  {m.cta}
                </ButtonLink>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-mist">
        <Container className="py-20 md:py-24 grid gap-16 md:grid-cols-2">
          <div>
            <SectionTitle className="mb-6 md:text-4xl">What every engagement includes</SectionTitle>
            <CheckList items={promise} />
          </div>
          <div>
            <SectionTitle className="mb-6 md:text-4xl">How we fit into your team</SectionTitle>
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                { title: "Your tools", text: "GitHub or GitLab, Jira, Linear or Trello, Slack or WhatsApp. We join yours." },
                { title: "Your hours", text: "At least 4 hours of overlap with UK and EU days. US calls by arrangement." },
                { title: "Weekly update", text: "What shipped, what is next, any risk. Short enough to forward to your client." },
                { title: "Clean handover", text: "Docs, credentials list and a walkthrough call, so your team can carry on without us." },
              ].map((f) => (
                <div key={f.title} className="rounded-2xl border border-brand-sand bg-white p-6">
                  <p className="mb-2 font-semibold text-brand-indigo">{f.title}</p>
                  <p className="leading-relaxed text-slate-600">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Tell us about your project. We will recommend the right model."
        buttonLabel="Book a 20-minute call"
        href="/contact/"
      />
    </>
  );
}
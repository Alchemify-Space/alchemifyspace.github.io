import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/app/lib/seo";
import { JsonLd } from "@/app/components/JsonLd";
import { site } from "@/app/lib/site";
import { industries, services } from "@/app/lib/services";
import {
  ButtonLink,
  Container,
  CtaBand,
  PageHero,
  SectionTitle,
} from "@/app/components/marketing";

export const metadata = pageMetadata({
  title: "Software Development Services",
  description:
    "Full-stack software development company: web, mobile, backend, ecommerce, AI, cloud/DevOps, UI/UX and custom software. Fixed scope, senior engineers, worldwide delivery.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Software development",
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed: ["GB", "EU", "US", "AE", "AU", "PK"],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Software development services",
            itemListElement: services.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.name, description: s.short },
            })),
          },
        }}
      />
      <PageHero eyebrow="What we do" title="One team for the whole build.">
        <p className="mb-9 max-w-[640px] text-lg md:text-[19px] leading-relaxed text-slate-200">
          Strategy, design, engineering and cloud under one roof. Pick a single service or hand us the
          whole product, we cover every field with a fixed scope and a written quote.
        </p>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/contact/">Get a quote</ButtonLink>
          <ButtonLink href="/work/" variant="outline-light">
            See our work
          </ButtonLink>
        </div>
      </PageHero>

      <section>
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-3">Services</SectionTitle>
          <p className="mb-12 max-w-[640px] text-lg text-slate-600">
            Full-cycle coverage, from the first workshop to the thousandth release.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}/`}
                  className="group flex flex-col gap-4 rounded-2xl border border-brand-sand bg-white p-7 transition-shadow hover:shadow-md"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-tint text-brand-purple">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-brand-indigo">{s.name}</h3>
                  <p className="leading-relaxed text-slate-600">{s.short}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 font-semibold text-brand-purple group-hover:text-brand-purple-dark">
                    Explore <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-brand-mist">
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-3">Industries we serve</SectionTitle>
          <p className="mb-10 max-w-[640px] text-lg text-slate-600">
            We have shipped in these sectors, so we already know the workflows and expectations.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {industries.map((i) => (
              <span key={i} className="rounded-full border border-brand-sand bg-white px-4 py-2 text-[15px] text-slate-700">
                {i}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Tell us what you want to build. We will scope it."
        buttonLabel="Get a quote"
        href="/contact/"
      />
    </>
  );
}
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/app/lib/seo";
import { JsonLd } from "@/app/components/JsonLd";
import { site } from "@/app/lib/site";
import { getService, services } from "@/app/lib/services";
import {
  ButtonLink,
  CheckList,
  Container,
  CtaBand,
  PageHero,
  SectionTitle,
} from "@/app/components/marketing";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.name,
    description: service.short,
    path: `/services/${service.slug}/`,
  });
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: service.name,
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed: ["GB", "EU", "US", "AE", "AU", "PK"],
          description: service.heroText,
        }}
      />
      <PageHero eyebrow={service.eyebrow} title={service.heroTitle}>
        <p className="mb-9 max-w-[620px] text-lg md:text-[19px] leading-relaxed text-slate-200">
          {service.heroText}
        </p>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/contact/">Get a quote</ButtonLink>
          <ButtonLink href="/work/" variant="outline-light">
            See our work
          </ButtonLink>
        </div>
      </PageHero>

      <section>
        <Container className="py-20 md:py-24 grid gap-16 md:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-tint text-brand-purple">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <SectionTitle className="mb-6 md:text-4xl">What you get</SectionTitle>
            <CheckList items={service.deliverables} />
          </div>
          <div>
            <SectionTitle className="mb-6 md:text-4xl">Tech we use</SectionTitle>
            <div className="flex flex-wrap gap-2.5">
              {service.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-brand-sand bg-white px-4 py-2 text-[15px] text-slate-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-brand-mist">
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-10">How a project runs</SectionTitle>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {service.stages.map((s, i) => (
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

      {service.relatedProducts.length > 0 && (
        <section>
          <Container className="py-20 md:py-24">
            <SectionTitle className="mb-10">Related products</SectionTitle>
            <div className="grid gap-6 md:grid-cols-3">
              {service.relatedProducts.map((p) => (
                <Link
                  key={p.name}
                  href={p.href}
                  className="group flex flex-col gap-2.5 rounded-2xl border border-brand-sand bg-white p-7 transition-shadow hover:shadow-md"
                >
                  <span className="font-heading text-xl font-semibold text-brand-indigo">{p.name}</span>
                  <span className="leading-relaxed text-slate-600">{p.text}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 font-semibold text-brand-purple group-hover:text-brand-purple-dark">
                    View <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="bg-brand-mist">
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-10">Other services</SectionTitle>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => {
              const OIcon = o.icon;
              return (
                <Link
                  key={o.slug}
                  href={`/services/${o.slug}/`}
                  className="group flex items-start gap-4 rounded-2xl border border-brand-sand bg-white p-6 transition-shadow hover:shadow-md"
                >
                  <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-brand-tint text-brand-purple">
                    <OIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-brand-indigo">{o.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-600">{o.short}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaBand
        title={`Have a ${service.name.toLowerCase()} project? Let's scope it.`}
        buttonLabel="Get a quote"
        href="/contact/"
      />
    </>
  );
}
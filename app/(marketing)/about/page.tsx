import Image from "next/image";
import { pageMetadata } from "@/app/lib/seo";
import { ButtonLink, CheckList, Container, CtaBand, Eyebrow, PageHero, SectionTitle } from "@/app/components/marketing";
import { site } from "@/app/lib/site";
import { StudioVisual } from "@/app/components/StudioVisual";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Alchemify Space is a registered Flutter + AI app studio in Pakistan, founded by Javeed Ishaq. You work directly with the developer who writes the code.",
  path: "/about/",
});

const facts = [
  { label: "Legal name", value: site.legalName },
  { label: "Google Play", value: "Verified organisation developer: Alchemify Space" },
  { label: "Based in", value: "Lahore, Pakistan" },
  { label: "SECP CUIN", value: site.secpCuin },
  { label: "NTN", value: site.ntn },
  { label: "D-U-N-S", value: site.duns },
];

const principles = [
  "Specialise: Flutter, Supabase, Firebase, Next.js and AI APIs, done well.",
  "Honest scope: we say no to work we are not the right fit for.",
  "Ship and show: Glamio, our own booking app, shows the quality of our work.",
  "Write it down: weekly updates, setup docs and clean handover.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Alchemify Space"
        title="A software development company that ships."
        aside={<StudioVisual className="fade-up-delay flex-[0_1_480px]" />}
      >
        <p className="max-w-[580px] text-lg leading-relaxed text-slate-300">
          We build web, mobile, backend, ecommerce, AI and cloud products for businesses and
          agencies worldwide, and run our own ready-to-launch software.
        </p>
      </PageHero>

      <section>
        <Container className="py-20 md:py-24 grid gap-16 md:grid-cols-2">
          <div>
            <div className="mb-5 flex items-center gap-5">
              <Image
                src={site.founder.headshot}
                alt="Javeed Ishaq"
                width={96}
                height={96}
                className="h-24 w-24 flex-none rounded-full object-cover ring-4 ring-brand-tint"
              />
              <div>
                <Eyebrow>Founder</Eyebrow>
                <SectionTitle className="-mt-2">Javeed Ishaq</SectionTitle>
                <p className="mt-1 font-medium text-slate-600">Founder and lead developer</p>
              </div>
            </div>
            <p className="mb-4 text-lg leading-relaxed text-slate-700">
              Javeed builds Flutter apps, Supabase backends and AI features, and shares how on the
              Alchemify Space YouTube channel.
            </p>
            <p className="mb-8 text-lg leading-relaxed text-slate-700">
              You talk to the person who writes the code. No account managers, no hand-offs.
            </p>
            <ButtonLink href={site.youtube} variant="outline">
              Watch us build on YouTube
            </ButtonLink>
          </div>
          <div>
            <SectionTitle className="mb-6 md:text-4xl">How we work</SectionTitle>
            <CheckList items={principles} />
          </div>
        </Container>
      </section>

      <section className="bg-brand-mist">
        <Container className="py-20 md:py-24">
          <SectionTitle className="mb-8">Company details</SectionTitle>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-brand-sand bg-white p-6">
                <dt className="mb-1 text-[13px] font-semibold text-slate-600">{f.label}</dt>
                <dd className="font-medium text-brand-indigo">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <CtaBand title="Want to see if we are the right fit?" buttonLabel="Book a 20-minute call" />
    </>
  );
}

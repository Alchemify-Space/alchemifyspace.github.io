import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { site } from "@/app/lib/site";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-[1200px] mx-auto px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

/** Small uppercase label with a gold rule in front of it. */
export function Eyebrow({
  children,
  onDark = false,
  className = "",
}: {
  children: React.ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] ${
        onDark ? "text-brand-gold" : "text-brand-purple"
      } ${className}`}
    >
      <span aria-hidden="true" className="h-px w-8 bg-brand-gold" />
      {children}
    </p>
  );
}

export function SectionTitle({
  children,
  className = "",
  onDark = false,
}: {
  children: React.ReactNode;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <h2
      className={`font-heading text-[34px] md:text-[46px] leading-[1.1] font-medium ${
        onDark ? "text-white" : "text-brand-indigo"
      } ${className}`}
    >
      {children}
    </h2>
  );
}

/** Eyebrow + title + lead paragraph, the standard opening of a section. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  onDark = false,
  center = false,
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  onDark?: boolean;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`mb-14 max-w-[720px] ${center ? "mx-auto text-center [&>p:first-child]:justify-center" : ""} ${className}`}>
      {eyebrow && <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>}
      <SectionTitle onDark={onDark}>{title}</SectionTitle>
      {lead && (
        <p className={`mt-5 text-lg leading-relaxed ${onDark ? "text-slate-300" : "text-slate-600"}`}>
          {lead}
        </p>
      )}
    </div>
  );
}

type ButtonVariant = "gold" | "indigo" | "outline" | "outline-light";

const buttonStyles: Record<ButtonVariant, string> = {
  gold: "bg-brand-gold text-brand-indigo shadow-[0_10px_30px_-12px_rgb(217_165_92/0.7)] hover:bg-[#e2b371]",
  indigo: "bg-brand-indigo text-white shadow-[0_10px_30px_-14px_rgb(18_58_86/0.8)] hover:bg-[#0e3049]",
  outline:
    "border border-brand-indigo/25 bg-white/60 text-brand-indigo hover:border-brand-indigo hover:bg-white",
  "outline-light":
    "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
};

export function ButtonLink({
  href,
  children,
  variant = "gold",
  className = "",
  staticPage = false,
  arrow = variant === "gold" || variant === "indigo",
}: {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  /** Plain HTML page in public/ (not a Next.js route): load it with a normal link. */
  staticPage?: boolean;
  /** Trailing arrow; on by default for the solid variants. */
  arrow?: boolean;
}) {
  const classes = `group inline-flex items-center justify-center gap-2 min-h-12 px-7 py-3.5 rounded-full font-semibold text-[15px] tracking-[0.01em] transition-all duration-300 ${buttonStyles[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
          aria-hidden="true"
        />
      )}
    </>
  );
  if (href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  if (staticPage) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

/** Text link with an arrow, for "View", "All work" and similar. */
export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 font-semibold text-brand-purple hover:text-brand-purple-dark ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-4 text-[17px] leading-relaxed text-slate-700">
      {items.map((item) => (
        <li key={item} className="flex gap-3.5">
          <span className="mt-1 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-brand-tint">
            <Check className="h-3 w-3 text-brand-purple" strokeWidth={3} aria-hidden="true" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Badge({
  children,
  tone = "accent",
}: {
  children: React.ReactNode;
  tone?: "accent" | "muted";
}) {
  return (
    <span
      className={`self-start whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${
        tone === "accent"
          ? "bg-brand-tint text-brand-purple-dark"
          : "bg-brand-mist text-slate-700"
      }`}
    >
      {children}
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  children,
  aside,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-glow text-white">
      <div aria-hidden="true" className="bg-grid-fine pointer-events-none absolute inset-0" />
      <Container className="relative py-24 md:py-32 flex flex-wrap items-center gap-14">
        <div className="fade-up flex-[1_1_520px] min-w-0">
          <Eyebrow onDark>{eyebrow}</Eyebrow>
          <h1 className="font-heading text-[42px] md:text-[64px] leading-[1.04] font-medium tracking-[-0.02em] mb-7">
            {title}
          </h1>
          {children}
        </div>
        {aside}
      </Container>
      <div aria-hidden="true" className="h-px bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent" />
    </section>
  );
}

export function CtaBand({
  title,
  buttonLabel,
  href = site.bookingUrl,
  text = "Tell us what you are building. You get a written scope, timeline and fixed quote before any work starts.",
}: {
  title: string;
  buttonLabel: string;
  href?: string;
  text?: string;
}) {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[28px] bg-navy-glow px-8 py-14 md:px-16 md:py-20 text-white">
          <div aria-hidden="true" className="bg-grid-fine pointer-events-none absolute inset-0" />
          <div className="relative flex flex-wrap items-end justify-between gap-10">
            <div className="flex-[1_1_520px] min-w-0">
              <Eyebrow onDark>Start a project</Eyebrow>
              <h2 className="font-heading text-[34px] md:text-[48px] leading-[1.08] font-medium">{title}</h2>
              <p className="mt-5 max-w-[560px] text-lg leading-relaxed text-slate-300">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={href}>{buttonLabel}</ButtonLink>
              <ButtonLink href={site.whatsappHref} variant="outline-light">
                WhatsApp us
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Card({
  children,
  highlight = false,
  className = "",
}: {
  children: React.ReactNode;
  highlight?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`lift relative bg-white rounded-[20px] p-7 md:p-9 flex flex-col gap-4 border ${
        highlight
          ? "border-brand-gold shadow-[0_24px_60px_-30px_rgb(184_135_63/0.6)]"
          : "border-brand-sand"
      } ${className}`}
    >
      {children}
    </div>
  );
}

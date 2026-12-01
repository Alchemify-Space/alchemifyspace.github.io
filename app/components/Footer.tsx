import Link from "next/link";
import Image from "next/image";
import { site } from "@/app/lib/site";
import { services } from "@/app/lib/services";
import { CopyEmail } from "@/app/components/CopyEmail";

const companyLinks = [
  { name: "About", href: "/about/" },
  { name: "Work", href: "/work/" },
  { name: "Products", href: "/products/" },
  { name: "Hire Us", href: "/hire-us/" },
  { name: "For Agencies", href: "/agencies/" },
  { name: "Blog", href: "/blog/" },
  { name: "FAQ", href: "/faq/" },
  { name: "Contact", href: "/contact/" },
];

const heading = "mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold";
const link = "text-slate-300 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-ink text-[15px] text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[620px] rounded-full bg-brand-purple/25 blur-[120px]"
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 pt-20 pb-12">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-8 border-b border-white/10 pb-14">
          <p className="max-w-[640px] font-heading text-[32px] md:text-[44px] leading-[1.1] text-white">
            Software that is built properly, <em className="text-gold-gradient">and shipped.</em>
          </p>
          <Link
            href="/contact/"
            className="rounded-full bg-brand-gold px-7 py-3.5 font-semibold text-brand-indigo transition-colors hover:bg-[#e2b371]"
          >
            Start a project
          </Link>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <Image
                src="/images/logo/alchemify-icon.png"
                alt=""
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="font-heading text-xl text-white">{site.name}</span>
            </div>
            <p className="mb-5 max-w-[320px] leading-relaxed text-slate-400">
              A registered software company building web, mobile, backend, ecommerce, AI and cloud
              products for businesses and agencies worldwide.
            </p>
            <p className="text-slate-400">Lahore, Pakistan</p>
          </div>

          <div className="flex flex-col gap-3">
            <p className={heading}>Services</p>
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}/`} className={link}>
                {s.name}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <p className={heading}>Company</p>
            {companyLinks.map((l) => (
              <Link key={l.href} href={l.href} className={link}>
                {l.name}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <p className={heading}>Contact</p>
            <CopyEmail
              linkClassName={link}
              buttonClassName="text-slate-400 hover:bg-white/10 hover:text-white"
            />
            <a href={site.whatsappHref} className={link}>
              WhatsApp {site.phoneDisplay}
            </a>
            <a href={site.youtube} target="_blank" rel="noopener noreferrer" className={link}>
              YouTube
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[13px] text-slate-400">
          <span>
            © {new Date().getFullYear()} {site.legalName}
          </span>
          <span className="flex flex-wrap gap-x-6 gap-y-1">
            <span>SECP CUIN {site.secpCuin}</span>
            <span>NTN {site.ntn}</span>
            <span>D-U-N-S {site.duns}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { mainNav, site } from "@/app/lib/site";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 text-brand-indigo">
      <Image
        src="/images/logo/alchemify-icon.png"
        alt=""
        width={40}
        height={40}
        className="rounded-full ring-1 ring-brand-sand"
        priority
      />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[21px] font-semibold tracking-[-0.01em]">Alchemify Space</span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-purple">
          Software studio
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname?.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-sand/70 bg-brand-ivory/85 backdrop-blur-xl supports-[backdrop-filter]:bg-brand-ivory/75">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden lg:flex items-center gap-8 text-[14.5px] font-medium">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative py-2.5 transition-colors hover:text-brand-purple after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:bg-brand-gold after:transition-transform after:duration-300 ${
                isActive(item.href)
                  ? "text-brand-purple after:scale-x-100"
                  : "text-brand-indigo/85 after:scale-x-0 hover:after:scale-x-100"
              }`}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href={site.bookingUrl}
            className="ml-2 rounded-full bg-brand-indigo px-6 py-3 font-semibold text-white transition-colors hover:bg-[#0e3049]"
          >
            Book a call
          </Link>
        </nav>

        <Sheet>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open menu"
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full text-brand-indigo hover:bg-brand-mist"
            >
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[320px] bg-brand-ivory p-6">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <div className="mt-6 flex flex-col gap-6">
              <Logo />
              <nav aria-label="Mobile" className="flex flex-col">
                {mainNav.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="border-b border-brand-sand py-3.5 font-heading text-xl text-brand-indigo hover:text-brand-purple"
                    >
                      {item.name}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link
                    href="/contact/"
                    className="border-b border-brand-sand py-3.5 font-heading text-xl text-brand-indigo hover:text-brand-purple"
                  >
                    Contact
                  </Link>
                </SheetClose>
              </nav>
              <SheetClose asChild>
                <Link
                  href={site.bookingUrl}
                  className="rounded-full bg-brand-indigo px-5 py-3.5 text-center font-semibold text-white"
                >
                  Book a call
                </Link>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

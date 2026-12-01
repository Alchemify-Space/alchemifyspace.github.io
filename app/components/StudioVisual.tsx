import { BadgeCheck } from "lucide-react";

// Decorative hero visual: a composition of the kind of software we build (web admin,
// mobile booking app, Flutter code), drawn in the logo palette. Built in HTML/CSS so it
// stays sharp, and so the site does not rely on stock or AI-generated photos.

const bars = [38, 56, 44, 70, 62, 88, 74];

function BrowserWindow() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.65)]">
      <div className="flex items-center gap-1.5 border-b border-slate-100 bg-[#f6f3ec] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#e3d3b8]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e3d3b8]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e3d3b8]" />
        <span className="ml-3 h-5 flex-1 rounded-md bg-white px-2 text-[10px] leading-5 text-slate-400">
          admin.yourproduct.com
        </span>
      </div>
      <div className="grid grid-cols-[72px_1fr]">
        <div className="flex flex-col gap-2.5 bg-brand-indigo p-3">
          <span className="mb-1 h-5 w-5 rounded-md bg-brand-gold" />
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`h-2 rounded-full ${i === 1 ? "bg-white/80" : "bg-white/20"}`} />
          ))}
        </div>
        <div className="p-4 text-slate-900">
          <p className="font-heading text-[15px] text-brand-indigo">Overview</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              ["Revenue", "$12.4k"],
              ["Bookings", "318"],
              ["Retention", "92%"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-brand-mist px-2.5 py-2">
                <p className="text-[9px] text-slate-500">{k}</p>
                <p className="font-heading text-[14px] text-brand-indigo">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex h-[88px] items-end gap-2 border-b border-slate-100 pb-1">
            {bars.map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-[4px] ${i === 5 ? "bg-brand-purple" : "bg-[#b9d4d9]"}`}
              />
            ))}
          </div>
          <div className="mt-3 flex flex-col gap-1.5">
            {[70, 52, 40].map((w, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
                <span className="h-1.5 rounded-full bg-slate-200" style={{ width: `${w}%` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div className="w-[170px] rounded-[30px] bg-brand-ink p-2 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.7)] ring-1 ring-white/10">
      <div className="flex flex-col gap-2 rounded-[24px] bg-white px-3.5 pb-4 pt-5 text-slate-900">
        <p className="text-[9px] text-slate-500">Book at</p>
        <p className="-mt-1.5 font-heading text-[15px] text-brand-indigo">Studio Nine</p>
        <div className="flex justify-between rounded-lg border border-brand-gold bg-brand-tint px-2 py-1.5 text-[10px]">
          <span className="font-semibold">Skin fade</span>
          <span className="text-slate-500">45m</span>
        </div>
        <div className="flex justify-between rounded-lg border border-slate-200 px-2 py-1.5 text-[10px]">
          <span className="font-semibold">Beard trim</span>
          <span className="text-slate-500">20m</span>
        </div>
        <div className="mt-1 grid grid-cols-3 gap-1 text-center text-[9px]">
          <span className="rounded-md border border-slate-200 py-1">10:00</span>
          <span className="rounded-md bg-brand-indigo py-1 text-white">14:30</span>
          <span className="rounded-md border border-slate-200 py-1">16:00</span>
        </div>
        <div className="mt-1 rounded-lg bg-brand-gold py-2 text-center text-[10px] font-semibold text-brand-indigo">
          Confirm booking
        </div>
      </div>
    </div>
  );
}

function CodeCard() {
  return (
    <div className="w-[230px] rounded-xl border border-white/10 bg-[#0a2338]/95 p-4 font-mono text-[10.5px] leading-[1.7] shadow-[0_30px_60px_-24px_rgb(0_0_0/0.7)] backdrop-blur">
      <p>
        <span className="text-[#8fd0dc]">final</span> <span className="text-white">booking</span>{" "}
        <span className="text-slate-400">=</span> <span className="text-brand-gold">await</span>
      </p>
      <p className="pl-3 text-white">
        api.<span className="text-[#8fd0dc]">book</span>(slot);
      </p>
      <p>
        <span className="text-brand-gold">if</span> <span className="text-white">(booking.ok)</span>{" "}
        <span className="text-slate-400">{"{"}</span>
      </p>
      <p className="pl-3 text-white">
        notify.<span className="text-[#8fd0dc]">remind</span>(
        <span className="text-[#e8c48a]">&apos;1h&apos;</span>);
      </p>
      <p className="text-slate-400">{"}"}</p>
    </div>
  );
}

export function StudioVisual({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative mx-auto w-full max-w-[520px] ${className}`}>
      {/* soft logo-coloured light behind the composition */}
      <div className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-purple/40 blur-[90px]" />
      <div className="absolute -bottom-6 right-6 h-40 w-40 rounded-full bg-brand-gold/25 blur-[70px]" />

      <div className="relative pb-24 pr-10 sm:pr-16">
        <BrowserWindow />
      </div>
      <div className="absolute bottom-0 right-0">
        <Phone />
      </div>
      <div className="absolute -left-4 bottom-6 hidden sm:block">
        <CodeCard />
      </div>
      <div className="absolute -top-5 right-2 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/95 px-3.5 py-2.5 text-brand-indigo shadow-xl">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-tint">
          <BadgeCheck className="h-4 w-4 text-brand-purple" />
        </span>
        <span className="text-[12px] leading-tight">
          <span className="block font-semibold">Verified developer</span>
          <span className="text-slate-500">Google Play</span>
        </span>
      </div>
    </div>
  );
}

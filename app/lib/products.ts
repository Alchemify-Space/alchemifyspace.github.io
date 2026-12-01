export type ProductStatus = "live" | "planned";

export interface Product {
  slug: string;
  name: string;
  category: string;
  summary: string;
  status: ProductStatus;
  badge: string;
  href: string;
  linkLabel: string;
  tech: string[];
}

export const productCategories = [
  "All",
  "Booking",
  "Ecommerce",
  "SaaS",
  "Productivity",
] as const;

export const products: Product[] = [
  {
    slug: "glamio",
    name: "Glamio",
    category: "Booking",
    summary:
      "Salon and barber booking: Flutter customer and staff apps with a Next.js owner admin on Supabase. No PHP server.",
    status: "live",
    badge: "On CodeCanyon",
    href: "/products/#glamio",
    linkLabel: "View details",
    tech: ["Flutter", "Supabase", "Next.js"],
  },
  {
    slug: "warrantiq",
    name: "WarrantIQ",
    category: "Productivity",
    summary:
      "Warranty and receipt tracker with AI scanning, expiry reminders and one-tap claim messages. On Google Play.",
    status: "live",
    badge: "Live",
    href: "/apps/warrantiq/",
    linkLabel: "View app",
    tech: ["Flutter", "AI", "Firebase"],
  },
  {
    slug: "stampwallet",
    name: "StampWallet",
    category: "Productivity",
    summary:
      "Loyalty stamp-card tracker with rewards and expiry dates. No account needed, private by default.",
    status: "live",
    badge: "Live",
    href: "/apps/stampwallet/",
    linkLabel: "View app",
    tech: ["Flutter"],
  },
  {
    slug: "clinic-booking",
    name: "Clinic booking",
    category: "Booking",
    summary:
      "Appointments for clinics and doctors, on the same tested booking engine as Glamio.",
    status: "planned",
    badge: "Planned",
    href: "/contact/",
    linkLabel: "Get notified",
    tech: ["Flutter", "Supabase"],
  },
  {
    slug: "gym-studio",
    name: "Gym and studio",
    category: "Booking",
    summary:
      "Classes, trainers and member bookings on the Glamio engine, branded for your studio.",
    status: "planned",
    badge: "Planned",
    href: "/contact/",
    linkLabel: "Get notified",
    tech: ["Flutter", "Supabase"],
  },
  {
    slug: "task-manager",
    name: "Task manager SaaS",
    category: "SaaS",
    summary:
      "Multi-tenant project and task management SaaS with teams, boards and subscriptions.",
    status: "planned",
    badge: "Planned",
    href: "/contact/",
    linkLabel: "Get notified",
    tech: ["Next.js", "Supabase"],
  },
  {
    slug: "ecommerce-store",
    name: "Ecommerce storefront",
    category: "Ecommerce",
    summary:
      "A conversion-focused online store with payments, inventory and an admin dashboard.",
    status: "planned",
    badge: "Planned",
    href: "/contact/",
    linkLabel: "Get notified",
    tech: ["Next.js", "Stripe"],
  },
];
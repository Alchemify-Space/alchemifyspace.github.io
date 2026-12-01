// Single source for company facts and contact details used across the site.

export const site = {
  name: "Alchemify Space",
  legalName: "ALCHEMIFYSPACE (SMC-PRIVATE) LIMITED",
  url: "https://www.alchemifyspace.com",
  tagline: "Full-stack software development, built to ship.",
  // All three are Cloudflare Email Routing aliases that land in alchemifyspace@gmail.com.
  email: "hello@alchemifyspace.com", // public address: site, signature, LinkedIn, Clutch
  supportEmail: "support@alchemifyspace.com", // Glamio / CodeCanyon buyers
  founderEmail: "javeed@alchemifyspace.com", // personal outreach to agencies (not shown on the site)
  phoneDisplay: "+92 310 1556061",
  phoneHref: "tel:+923101556061",
  whatsappHref: "https://wa.me/923101556061",
  youtube: "https://youtube.com/@AlchemifySpace",
  // Public "based in" line: the real city of the registered office (full village address stays off the pages).
  location: "Sahiwal, Pakistan",
  // Registered office exactly as on SECP / D&B records (Apple and Google match it).
  address: [
    "Chak No. 60-61 GD, Post Office Chak No. 66 GD",
    "Tehsil and District Sahiwal, Sahiwal, Punjab 57000, Pakistan",
  ],
  founder: {
    name: "Javeed Ishaq",
    role: "Founder and lead developer",
    // Real photos only (no AI-generated images). Both are crops of one desk photo.
    headshot: "/images/team/javeed-face.jpg", // face only: small round avatars (about, contact)
    deskPhoto: "/images/team/javeed-desk.jpg", // at the desk: home founder section, structured data
  },
  secpCuin: "0357394",
  ntn: "K025400",
  duns: "31-156-4311",
  // Set NEXT_PUBLIC_BOOKING_URL (Cal.com / Calendly) to send "Book a call" straight to a scheduler.
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "/contact/",
} as const;

export const mainNav = [
  { name: "Services", href: "/services/" },
  { name: "Products", href: "/products/" },
  { name: "Work", href: "/work/" },
  { name: "Hire Us", href: "/hire-us/" },
  { name: "About", href: "/about/" },
  { name: "Blog", href: "/blog/" },
] as const;

/**
 * Site-wide navigation, contact, and footer data.
 * All internal links use the locked canonical paths (lowercase, trailing slash).
 */
import type { IconName } from "@/components/ui/Icon";

export interface NavLink {
  label: string;
  href: string;
}

/** Primary nav (logo row). "Home" is the active item on the homepage. */
export const PRIMARY_NAV: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Umrah Packages", href: "/umrah-packages/" },
  { label: "Hajj Packages", href: "/hajj-packages/" },
  { label: "Transport", href: "/umrah-transport/" },
  { label: "Contact", href: "/contact/" },
];

/** Nested primary menu with dropdowns (mirrors the live WordPress navbar). */
export interface MenuItem {
  label: string;
  href?: string; // group headers (e.g. "Specialized") have no link
  children?: MenuItem[];
}

export const MENU: MenuItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  {
    // Group-only heading (no standalone page) — opens the submenu on click/hover.
    label: "Umrah",
    children: [
      { label: "Umrah Packages", href: "/umrah-packages/" },
      { label: "3-Star Umrah", href: "/umrah-packages/3-star/" },
      { label: "4-Star Umrah", href: "/umrah-packages/4-star/" },
      { label: "5-Star Umrah", href: "/umrah-packages/5-star/" },
      { label: "Ramadan Umrah", href: "/umrah-packages/ramadan/" },
      { label: "December Umrah", href: "/umrah-packages/december/" },
      { label: "January Umrah", href: "/umrah-packages/january/" },
    ],
  },
  {
    // Group-only heading (no standalone page) — opens the submenu on click/hover.
    label: "Hajj",
    children: [{ label: "Hajj Packages", href: "/hajj-packages/" }],
  },
  {
    label: "Transport",
    href: "/umrah-transport/",
    children: [
      { label: "Vehicles", href: "/umrah-transport/vehicles/" },
      { label: "Routes", href: "/umrah-transport/routes/" },
      { label: "Ziyarat", href: "/ziyarat/" },
    ],
  },
  { label: "Contact", href: "/contact/" },
];

/** Utility strip quick links (desktop left; collapse into drawer on mobile). */
export const UTILITY_NAV: NavLink[] = [
  { label: "Umrah Packages", href: "/umrah-packages/" },
  { label: "Hajj Packages", href: "/hajj-packages/" },
  { label: "Transport", href: "/umrah-transport/" },
];

export interface Phone {
  country: string; // short label shown in gold, e.g. "UK"
  display: string; // human-readable, e.g. "+44 121 529 7739"
  tel: string; // tel: value, digits only with +, e.g. "+441215297739"
}

export const PHONES: Phone[] = [
  { country: "UK", display: "+44 121 529 7739", tel: "+441215297739" },
  { country: "KSA", display: "+966 58 384 2090", tel: "+966583842090" },
];

export const CONTACT_EMAIL = "info@sherytravels.co.uk";

/** Short brand tagline used in the footer. */
export const TAGLINE =
  "Your trusted partner for Hajj & Umrah — visas, hotels near the Haram, guided ziyarat, and reliable transport.";

/* ------------------------------- Footer ---------------------------------- */

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Umrah",
    links: [
      { label: "Umrah Packages", href: "/umrah-packages/" },
      { label: "3-Star Umrah", href: "/umrah-packages/3-star/" },
      { label: "4-Star Umrah", href: "/umrah-packages/4-star/" },
      { label: "5-Star Umrah", href: "/umrah-packages/5-star/" },
      { label: "Ramadan Umrah", href: "/umrah-packages/ramadan/" },
      { label: "December Umrah", href: "/umrah-packages/december/" },
      { label: "January Umrah", href: "/umrah-packages/january/" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Hajj Packages", href: "/hajj-packages/" },
      { label: "Transport", href: "/umrah-transport/" },
      { label: "Vehicles", href: "/umrah-transport/vehicles/" },
      { label: "Routes", href: "/umrah-transport/routes/" },
      { label: "Ziyarat", href: "/ziyarat/" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Payments & Refunds", href: "/payments-refunds/" },
      { label: "Complaints", href: "/complaints/" },
      { label: "Privacy Policy", href: "/privacy-policy/" },
      { label: "Terms & Conditions", href: "/terms-and-conditions/" },
    ],
  },
];

export interface SocialLink {
  label: string;
  href: string;
  icon: IconName;
}

export const SOCIALS: SocialLink[] = [
  { label: "Facebook", href: "https://www.facebook.com/sherytravels", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/sherytravels", icon: "instagram" },
  { label: "YouTube", href: "https://www.youtube.com/@sherytravels", icon: "youtube" },
  { label: "TikTok", href: "https://www.tiktok.com/@sherytravels", icon: "tiktok" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/sherytravels", icon: "linkedin" },
  { label: "X", href: "https://x.com/SheryTravels", icon: "x" },
];

/**
 * "First choice" reasons (homepage station-rail section). Verbatim client copy.
 * `icon` is a key mapped to an inline SVG in the Icon component.
 */

export interface Feature {
  num: string;
  icon: "premium" | "handshake" | "shuttle" | "tune";
  title: string;
  body: string;
}

export const FEATURES: Feature[] = [
  {
    num: "01",
    icon: "premium",
    title: "Pilgrim-Centered Approach",
    body: "Understanding your needs, priorities, and expectations is our top priority, and it shows in our dedication & commitment.",
  },
  {
    num: "02",
    icon: "handshake",
    title: "Budget-Friendly Packages",
    body: "From solo to family and group packages, providing the flexible options that suit your budget and preferences — what Shery Travels is made for.",
  },
  {
    num: "03",
    icon: "shuttle",
    title: "Guaranteed Comfort",
    body: "Providing comfort & peace of mind to our dear British Muslims through well-coordinated airport transfers, intercity transportation, and premium hotel bookings.",
  },
  {
    num: "04",
    icon: "tune",
    title: "24/7 Complete Guidance",
    body: "With us, pilgrims feel well supported throughout their journey until they reach back home to the UK. Our operators are only one call away.",
  },
];

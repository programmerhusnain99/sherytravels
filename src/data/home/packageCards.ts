import type { ComponentType } from "react";
import {
  FlightsIcon, HotelsIcon, VisaIcon, TransportIcon, GuideIcon,
} from "@/components/icons/PackageIcons";
import type { MonthKey } from "@/data/packages/months";

export type PackageCard = {
  title: string;
  image: string;
  highlights: string[];
  price: string;
  href: string;
  /** When set, a coloured month pill is shown beside the card's name. */
  month?: MonthKey;
};

export type PackageFeatureIcon = ComponentType<{ className?: string }>;

/** Shared feature row shown on every package card. */
export const PACKAGE_FEATURES: { Icon: PackageFeatureIcon; label: string }[] = [
  { Icon: FlightsIcon, label: "Flights" },
  { Icon: HotelsIcon, label: "Hotels" },
  { Icon: VisaIcon, label: "Visa" },
  { Icon: TransportIcon, label: "Transport" },
  { Icon: GuideIcon, label: "Guide" },
];

export const PACKAGE_CARDS: PackageCard[] = [
  {
    title: "14 Nights Umrah Package",
    image: "/images/home/popular/popular-1.jpg",
    highlights: ["8 in Makkah & 6 in Madinah", "Visa, Transport & Ziyarat", "Triple Room"],
    price: "$1,395",
    href: "/umrah-packages/",
  },
  {
    title: "10 Nights Umrah Package",
    image: "/images/home/popular/popular-2.jpg",
    highlights: ["6 in Makkah & 4 in Madinah", "Visa & Transport", "Quad Room"],
    price: "$1,180",
    href: "/umrah-packages/december/",
  },
  {
    title: "12 Nights Luxury Umrah",
    image: "/images/home/popular/popular-3.jpg",
    highlights: ["7 in Makkah & 5 in Madinah", "5★ Haram-view hotels", "Private Transfers"],
    price: "$2,640",
    href: "/umrah-packages/5-star/",
  },
  {
    title: "9 Nights Family Umrah",
    image: "/images/home/popular/popular-4.jpg",
    highlights: ["5 in Makkah & 4 in Madinah", "Family Rooms & Meals", "Guided Ziyarat"],
    price: "$1,620",
    href: "/umrah-packages/4-star/",
  },
  {
    title: "7 Nights Umrah Package",
    image: "/images/home/popular/popular-5.jpg",
    highlights: ["4 in Makkah & 3 in Madinah", "Visa & Transport", "Triple Room"],
    price: "$1,090",
    href: "/umrah-packages/3-star/",
  },
  {
    title: "Ramadan Umrah Special",
    image: "/images/home/popular/popular-6.jpg",
    highlights: ["Last 10 nights of Ramadan", "Hotels close to the Haram", "Visa & Transport included"],
    price: "$1,890",
    href: "/umrah-packages/ramadan/",
  },
  {
    title: "December Family Umrah",
    image: "/images/home/popular/popular-7.jpg",
    highlights: ["School-holiday departures", "Family rooms & meals", "Guided Ziyarat"],
    price: "$1,260",
    href: "/umrah-packages/december/",
  },
  {
    title: "16 Nights Extended Umrah",
    image: "/images/home/popular/popular-8.jpg",
    highlights: ["9 in Makkah & 7 in Madinah", "Premium-comfort hotels", "Visa & Transport included"],
    price: "$1,760",
    href: "/umrah-packages/4-star/",
  },
  {
    title: "5-Star Haram-View Umrah",
    image: "/images/home/popular/popular-9.jpg",
    highlights: ["6 Nights · 3 Makkah / 3 Madinah", "5★ Haram-view rooms", "Private transfers & guide"],
    price: "$2,480",
    href: "/umrah-packages/5-star/",
  },
];

/** Umrah tier/season cards for the homepage "Explore Our Umrah Packages" carousel. */
export const UMRAH_PACKAGES: PackageCard[] = [
  {
    title: "3-Star Umrah Package",
    image: "/images/home/home-hotel-grand.webp",
    highlights: ["7 Nights · 4 Makkah / 3 Madinah", "Comfortable hotels near the Haram", "Visa & Transport included"],
    price: "$940",
    href: "/umrah-packages/3-star/",
  },
  {
    title: "4-Star Umrah Package",
    image: "/images/home/home-hotel-kiswah.webp",
    highlights: ["10 Nights · 5 Makkah / 5 Madinah", "Premium-comfort hotels", "Visa & Transport included"],
    price: "$1,140",
    href: "/umrah-packages/4-star/",
  },
  {
    title: "5-Star Umrah Package",
    image: "/images/home/home-pkg-luxury.webp",
    highlights: ["6 Nights · 3 Makkah / 3 Madinah", "5★ Haram-view rooms", "Private transfers & guide"],
    price: "$1,670",
    href: "/umrah-packages/5-star/",
  },
  {
    title: "Ramadan Umrah Package",
    image: "/images/home/home-pkg-ramadan.webp",
    highlights: ["Ramadan departures", "Hotels close to the Haram", "Visa & Transport included"],
    price: "$1,890",
    href: "/umrah-packages/ramadan/",
  },
  {
    title: "December Umrah Package",
    image: "/images/home/home-pkg-december.webp",
    highlights: ["December departures", "Family-friendly options", "Visa & Transport included"],
    price: "$1,180",
    href: "/umrah-packages/december/",
  },
];

export const HAJJ_PACKAGES: PackageCard[] = [
  {
    title: "Economy Hajj Package",
    image: "/images/home/home-trending-hajj.webp",
    highlights: ["Shared Mina & Arafat camps", "Visa, Transport & Meals", "Quad Room"],
    price: "$8,400",
    href: "/hajj-packages/",
  },
  {
    title: "Standard Hajj Package",
    image: "/images/home/home-pkg-family.webp",
    highlights: ["Upgraded Mina tents", "Guided rituals & ziyarat", "Triple Room"],
    price: "$10,900",
    href: "/hajj-packages/",
  },
  {
    title: "Premium Hajj Package",
    image: "/images/home/home-pkg-luxury.webp",
    highlights: ["5★ Haram-view hotels", "VIP Mina & Arafat camps", "Double Room"],
    price: "$14,500",
    href: "/hajj-packages/",
  },
  {
    title: "Family Hajj Package",
    image: "/images/home/home-trending-family.webp",
    highlights: ["Family rooms & meals", "Group departures from the US", "Guided rituals"],
    price: "$11,600",
    href: "/hajj-packages/",
  },
  {
    title: "Group Hajj Package",
    image: "/images/home/home-trending-group.webp",
    highlights: ["Coordinated group travel", "Shared Mina & Arafat camps", "Triple Room"],
    price: "$9,200",
    href: "/hajj-packages/",
  },
  {
    title: "Executive Hajj Package",
    image: "/images/home/home-hotel-kiswah.webp",
    highlights: ["Upgraded hotels near the Haram", "Private transfers", "Double Room"],
    price: "$13,200",
    href: "/hajj-packages/",
  },
  {
    title: "Non-Shifting Hajj Package",
    image: "/images/home/home-hotel-grand.webp",
    highlights: ["Non-shifting Aziziyah stay", "Air-conditioned transport", "Quad Room"],
    price: "$9,900",
    href: "/hajj-packages/",
  },
  {
    title: "Comfort Hajj Package",
    image: "/images/home/home-trending-comfort.webp",
    highlights: ["4★ hotels in both cities", "Guided ziyarat tours", "Triple Room"],
    price: "$12,100",
    href: "/hajj-packages/",
  },
  {
    title: "VIP Hajj Package",
    image: "/images/home/home-trending-premium.webp",
    highlights: ["5★ suites steps from the Haram", "VIP Mina camps & priority service", "Double Room"],
    price: "$16,800",
    href: "/hajj-packages/",
  },
];

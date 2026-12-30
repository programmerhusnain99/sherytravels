import {
  Footprints, Plane, BadgeCheck, ShieldCheck, Utensils, Wallet, LifeBuoy,
  type LucideIcon,
} from "lucide-react";

/**
 * Bespoke content for the redesigned Ramadan Umrah page, transcribed from the
 * owner's "Ramadan Umrah Packages 2027" doc. Package-card prices live in
 * offers.ts; the per-tier "from" figures here match those cards.
 */

export interface RamadanFeature { Icon: LucideIcon; title: string; body: string }
export interface AshraStep { n: string; name: string; dates: string; crowd: string; tone: string; body: string }
export interface TierDeal { name: string; nights: string; from: string; body: string }
export interface TierBlock { star: string; stars: number; intro: string; deals: TierDeal[] }

export const RAMADAN = {
  meta: {
    title: "Ramadan Umrah Packages 2027 for 1st Ashra & Last 10 Days | Shery Travels",
    description:
      "Affordable Ramadan Umrah packages 2027 from the UK, starting from £899. 3, 4 & 5-star deals for the First Ashra and the Last 10 Days — flights, visa, hotels and transfers included.",
  },

  hero: {
    before: "Lock in Ramadan Umrah Packages 2027 from the ",
    accent: "UK",
    intro: [
      "Planning to perform Umrah this Ramadan, expected to begin around 8th February? Shery Travels brings you jaw-dropping Ramadan Umrah packages 2027 starting from £899.",
      "Let our experts handle flights, visas, hotels and transfers while you stay focused on seeking forgiveness and drawing closer to Allah.",
    ],
  },

  ashras: {
    eyebrow: "Full transparency",
    before: "Inside Each Ashra ",
    accent: "Price",
    intro:
      "Ramadan divides into three ashras, each with its own pace, crowd level and price. Here is exactly what to expect — so you can choose with complete clarity.",
    steps: [
      {
        n: "01",
        name: "First Ashra",
        dates: "8 – 17 February",
        crowd: "Moderate",
        tone: "A calmer, better-value start",
        body: "The first ten days (subject to moon sighting) are busy, but expected to be quieter than the rest — the calmest and most affordable way to begin Ramadan in the Haramain.",
      },
      {
        n: "02",
        name: "Second Ashra",
        dates: "18 – 26 February",
        crowd: "High",
        tone: "Busy, steady demand",
        body: "Through the middle ten days, both prices and crowds stay high as the blessed month builds towards its peak.",
      },
      {
        n: "03",
        name: "Last 10 Nights",
        dates: "27 February – 9 March",
        crowd: "Peak",
        tone: "The most sought-after nights",
        body: "The busiest and most rewarding days — pilgrims seek Laylat al-Qadr, offer nawafil and sit in i'tikaf on the odd nights. We make booking the last ten days effortless, for full peace of mind.",
      },
    ] as AshraStep[],
  },

  features: {
    eyebrow: "What sets us apart",
    before: "Why Pilgrims Choose Shery Travels This ",
    accent: "Ramadan",
    intro:
      "After your niyyah and setting a budget, choosing the right travel partner can feel overwhelming. Whether you travel alone, with your spouse, family or friends, you get complete support throughout — visa documentation, flights, a hotel near the Haram and inter-city transport, all pre-arranged. Here is what makes us distinctive.",
    items: [
      {
        Icon: Footprints,
        title: "Real Walking Distance, Zero Shuttles",
        body: "Every hotel we select is a genuine, flat walk from the gates of Masjid al-Haram and Masjid an-Nabawi — no crowded shuttle buses or long uphill treks. Travelling with elderly, disabled or unwell family, or infants? Just step out of your room and reach the courtyard in minutes. Wheelchairs, balanced meals and a proper guide can all be arranged — simply tell us at the time of booking.",
      },
      {
        Icon: Plane,
        title: "Direct Flights from London, Manchester & Birmingham",
        body: "In Ramadan, layovers exhaust elderly and sick pilgrims. Direct UK–Saudi flights take around 13–14 hours, while stops take far longer and drain you physically and mentally. Our team works hard to secure direct flights (subject to availability) — so book as early as possible to save time and money.",
      },
      {
        Icon: BadgeCheck,
        title: "Your Umrah Visa & Nusuk Permits, Done",
        body: "Once you book, we manage every step and stay with you 24/7 on WhatsApp, email, text and calls. From your Saudi Umrah visa (or e-Visa/ETA) to Nusuk-verified hotels, we also guide you through securing your timed Umrah permit and Rawdah Sharif slot on the Nusuk app before you even leave the UK. Just pack your ihram and travel with complete peace of mind.",
      },
      {
        Icon: ShieldCheck,
        title: "Book With Confidence: ATOL-Protected",
        body: "First-time and nervous travellers get our utmost care — every query solved so your mind stays at ease. We are a certified agency: ATOL-protected, IATA-certified and recognised by the Saudi Ministry of Hajj, with skilled, sincere and honest staff that sets us apart.",
      },
      {
        Icon: Utensils,
        title: "Suhoor, Iftar & Smooth Transport Covered",
        body: "We arrange comfortable, air-conditioned transport even in the busy Ramadan season — from a Jeddah Airport transfer to rides between your hotel and the Haramain for prayers. You can count on reliable transport throughout your entire stay.",
      },
      {
        Icon: Wallet,
        title: "Flexible Payment Plans & Clear Refunds",
        body: "Reserve from just a £50 deposit. We tell you every payment deadline and any extra charges before you pay. To cancel or change, call, WhatsApp or email us with your name, booking reference and travel dates — note that some flight, hotel and visa costs may be non-refundable.",
      },
      {
        Icon: LifeBuoy,
        title: "Dedicated Support Before & During Umrah",
        body: "Ramadan brings excitement and nerves alike. If you are unsure how to begin, what to pack, how to prepare for ihram or how to manage your routine while fasting, our staff guides you through packing, visa requirements, Nusuk registration, airport transfers, hotel check-ins and useful tips for the journey.",
      },
    ] as RamadanFeature[],
  },

  packages: {
    eyebrow: "All-inclusive deals",
    before: "All-Inclusive Ramadan Umrah Packages ",
    accent: "2027",
    intro:
      "Each of the three ashras carries its own pace, crowd level and price — the last ashra is usually the busiest and most rewarding. Explore our distinctive 3-Star, 4-Star and 5-Star deals and find the perfect balance of comfort and value, even in peak season.",
  },

  tiers: [
    {
      star: "3-Star",
      stars: 3,
      intro: "Budget-friendly economy deals that still deliver real comfort. Weigh up your needs, check your budget and choose the right package.",
      deals: [
        { name: "First Ashra", nights: "7 Nights · 4 Makkah, 3 Madinah", from: "From £1,050 pp", body: "Enjoy the peaceful first days of Ramadan in the Haramain. Hotels such as Emaar Al Khalil and Al Mokhtara Al Gharbi. Includes return flights, visa processing, 3-star stays, all airport-to-hotel transfers and guided trip assistance." },
        { name: "Last 10 Nights", nights: "10 Nights · 5 Makkah, 5 Madinah", from: "From £1,290 pp", body: "The most spiritually rewarding nights of the year — search for Laylat al-Qadr across five nights in each city. Ideal for anyone seeking a deeper spiritual retreat." },
        { name: "14 Nights", nights: "14 Nights · 7 Makkah, 7 Madinah", from: "From £1,295 pp", body: "A balanced two-week package with return flights, visa and 3-star accommodation in both cities, plus ample time for extra prayers, reciting the Quran and quiet reflection." },
      ],
    },
    {
      star: "4-Star",
      stars: 4,
      intro: "Superior accommodation, full-loop transport and visa support at genuinely affordable rates.",
      deals: [
        { name: "First Ashra", nights: "7 Nights · 4 Makkah, 3 Madinah", from: "From £1,250 pp", body: "Stay at top hotels like M Hotel Makkah by Millennium and Province Al Sham Hotel. Ground transfers, comfortable rooms, visa support and return flights — the perfect balance of convenience and value." },
        { name: "Last 10 Nights", nights: "10 Nights · 5 Makkah, 5 Madinah", from: "From £1,455 pp", body: "Spend the final ten days in hotels near the Haram, with flights, accommodation and transfers all arranged for an unforgettable experience in the blessed month." },
        { name: "14 Nights", nights: "14 Nights · 7 Makkah, 7 Madinah", from: "From £1,495 pp", body: "A full fortnight across both holy cities with everything organised end to end — flights, visa, 4-star hotels and transfers." },
      ],
    },
    {
      star: "5-Star",
      stars: 5,
      intro: "The finest facilities — direct and indirect flights, luxury Haram-view hotels in both Makkah and Madinah, with three deals to choose from.",
      deals: [
        { name: "First Ashra", nights: "7 Nights · 4 Makkah, 3 Madinah", from: "From £1,550 pp", body: "Premium, Haram-view hotels such as Le Méridien Towers Makkah and Pullman Zamzam Madinah. Return flights, visa, refined accommodation and transfers all coordinated for ease while you fast." },
        { name: "Last Ashra", nights: "10 Nights · 5 Makkah, 5 Madinah", from: "From £1,690 pp", body: "The best ten nights of Ramadan in top-quality accommodation, with every detail handled so you get the best of your time for Tahajjud and Taraweeh." },
        { name: "14 Nights", nights: "14 Nights · 7 Makkah, 7 Madinah", from: "From £1,750 pp", body: "The most complete tier of Ramadan travel — return flights, visa, luxury hotels and transfers for total comfort and peace of mind throughout your trip." },
      ],
    },
  ] as TierBlock[],

  vip: {
    eyebrow: "Tailored for you",
    before: "VIP & Customised Ramadan ",
    accent: "Packages",
    body: [
      "Looking for something built around your family's exact needs? We tailor any Ramadan 2027 package to your preferred travel dates, length of stay, UK departure airport and hotel choice — from Haram-view suites to interconnecting family rooms and Suhoor/Iftar meal plans.",
      "For a truly exceptional experience, our VIP packages add private luxury transfers, Haramain High-Speed Rail tickets and priority ground support from arrival to departure. Talk to our team to create your personalised Ramadan Umrah, then confirm it with a £50 deposit per person.",
    ],
    perks: ["Private luxury transfers", "Haramain High-Speed Rail", "Haram-view suites", "Suhoor & Iftar meal plans", "Priority ground support", "£50 deposit to confirm"],
  },

  explore: {
    before: "Explore More Umrah ",
    accent: "Packages",
    description:
      "Not travelling in Ramadan? Browse our December and January Umrah deals too — flights, visa, hotels near the Haram and transport, all arranged for you.",
  },

  whichTenDays: {
    eyebrow: "Still deciding?",
    before: "Which Ten Days of Ramadan Are Right for ",
    accent: "You?",
    intro: "Each ashra suits a different pilgrim. Pick the experience that matches your heart and your budget — our team will do the rest.",
    picks: [
      { tag: "Calm & value", title: "Begin with the First Ashra", body: "Quieter days and the most affordable Ramadan prices to settle into worship." },
      { tag: "Laylat al-Qadr", title: "Seek the Last 10 Nights", body: "The most rewarding nights of the year, i'tikaf and the search for Laylat al-Qadr." },
      { tag: "The complete stay", title: "Take the Full 14 Nights", body: "Two unhurried weeks across Makkah and Madinah for prayer, Quran and reflection." },
    ],
  },

  cta: {
    eyebrow: "Book your Ramadan Umrah",
    before: "Reserve Your Ramadan 2027 Umrah From Just a ",
    accent: "£50 Deposit",
    description:
      "No confusing portals, no missed deadlines and no last-minute rejections — we do what we say. Share your dates and group size and our team will build your Ramadan Umrah around you.",
  },

  faqIntro:
    "No confusing portals, no missed deadlines and no last-minute rejections at Shery Travels — we do what we say. Here are short answers to the questions we hear most.",
  faqs: [
    { q: "What is the cost of Umrah in Ramadan compared to other months?", a: "Umrah during Ramadan generally costs more than months like January, due to higher travel demand and accommodation prices — especially in the Last 10 Nights. Booking in the First 10 Days, or well in advance, helps you secure more affordable packages." },
    { q: "What does a Ramadan Umrah package include?", a: "Standard packages include return flights from the UK, accommodation in Makkah and Madinah, Umrah visa or e-Visa assistance, and airport-to-hotel ground transfers. Depending on your package, additional services may also be available." },
    { q: "What deposit is required to book a Ramadan Umrah package?", a: "You can reserve your Ramadan 2027 package with a low initial deposit of £50 per person, subject to airline and hotel terms. The remaining balance can be paid in instalments depending on your booking conditions." },
    { q: "Is it permitted to perform I'tikaf during my stay?", a: "Yes — you can perform I'tikaf at Masjid al-Haram or Masjid an-Nabawi, subject to mosque regulations and arrangements. Registration or permission may be required, particularly during the Last 10 Nights. Check the official Nusuk platform for the latest arrangements." },
    { q: "Which UK airports do you fly from for Ramadan Umrah?", a: "We offer direct flight options from major UK airports including London, Manchester and Birmingham, helping you avoid unnecessary travel fatigue." },
    { q: "Are the hotels within walking distance of the Haram?", a: "Yes, depending on the package you choose. Our hotels are carefully selected within walking distance of Masjid al-Haram and Masjid an-Nabawi, so you can reach prayers without relying on shuttle buses. Actual distances vary by hotel." },
    { q: "Will my Ramadan Umrah booking be ATOL protected?", a: "Yes — eligible flight-inclusive holiday packages are ATOL protected." },
    { q: "What is the best time to book Ramadan 2027 Umrah?", a: "As early as possible. Walking-distance hotels, direct flights and accommodation near the Haram are in high demand, especially for the Last 10 Nights. Early booking gives you more choice and a better chance of competitive prices." },
  ],
};

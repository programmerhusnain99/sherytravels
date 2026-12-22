/**
 * Per-page content for the Umrah packages pages (index + 3/4/5-star tiers),
 * transcribed from the client Word docs. Each page carries its own hero intro,
 * section headings, "Why Choose Us" cards, "Spiritual Highlights" items, the
 * Customise/Explore/CTA copy and the FAQ.
 */
import { Wallet, Users, BedDouble, CarFront, FileCheck2, Headset } from "lucide-react";
import type { IconCard } from "./packages";

export interface SectionHead {
  eyebrow?: string;
  headingBefore: string;
  headingAccent: string;
  description?: string;
}

export interface UmrahPageContent {
  /** Hero H1 override (tier pages otherwise use the tier default). */
  heroHead?: { before: string; accent: string };
  heroIntro: string[];
  packages: SectionHead;
  custom: { title: string; accent: string; description: string };
  why: SectionHead & { cards: IconCard[] };
  explore: SectionHead;
  highlights: SectionHead & { items: { title: string; body: string }[] };
  cta: { eyebrow?: string; headingBefore: string; headingAccent: string; description: string };
  faq: { intro?: string; items: { q: string; a: string }[] };
  meta?: { title: string; description: string };
}

export const UMRAH_CONTENT: Record<"index" | "3-star" | "4-star" | "5-star", UmrahPageContent> = {
  index: {
    heroHead: { before: "Your Blessed Umrah Packages From UK — Comfort, Convenience & ", accent: "Care" },
    heroIntro: [
      "Planning Umrah? Your pilgrimage is incomplete without choosing the right Umrah package from a trusted partner. Shery Travels caters to all your requirements, offering a diverse range of Umrah deals starting from £549. Choose 3-, 4- or 5-star packages to match your budget and preferences.",
    ],
    packages: {
      eyebrow: "Our packages",
      headingBefore: "Choose Your Umrah ",
      headingAccent: "Packages",
      description:
        "A smart decision can save you money and make your trip unforgettable. Choose affordability without compromising luxury across our wide range of Umrah packages. Whether you choose the most economical option — a 3-star, 7-day stay in a quad room — or a 4-star or 5-star fortnight stay, the comfort level will match your expectations.",
    },
    custom: {
      title: "Unbeatable Access to the Haram — Customize Your Visit",
      accent: "Visit",
      description:
        "Pilgrims can also customise their Umrah deals by describing their wishes and needs to our expert agents. Choose hotels, vehicles and stays of your own choice.",
    },
    why: {
      eyebrow: "Prioritise your comfort",
      headingBefore: "Why Choose Us? All-Inclusive Umrah Packages With Zero Hidden ",
      headingAccent: "Costs",
      description:
        "Shery Travels simplifies Umrah trips for British Muslims and arranges flight bookings, hotel accommodation, visa assistance, airport transfers, and intercity transport between Makkah and Madinah at very reasonable prices. Here's what we offer:",
      cards: [
        { Icon: Wallet, title: "Pocket-Friendly Packages", body: "Our Umrah package prices are pocket-friendly, giving peace of mind and premium comfort until you reach back home. Focus on Ibadah and build a stronger connection with Allah." },
        { Icon: Users, title: "Solo, Family & Group Booking", body: "Our UK consultants manage family, group and couple Umrah packages. You get dedicated support, on your terms and with ease." },
        { Icon: BedDouble, title: "Premium Accommodation", body: "Choose comfortable hotels in Makkah and Madinah — conveniently close to Masjid al-Haram and Masjid an-Nabawi for prayers throughout the day." },
        { Icon: CarFront, title: "Luxury Transport", body: "Our experienced, English-speaking drivers offer convenient transfers to the holy cities — between airports, hotels and the city — in modern, air-conditioned vehicles." },
      ],
    },
    explore: {
      eyebrow: "Keep exploring",
      headingBefore: "Custom Last-Minute Umrah Packages Tailored to Your Travel ",
      headingAccent: "Needs",
      description:
        "Enjoy your Umrah itinerary according to your budget, travel dates and preferences — plan your way with our tailor-made packages. Travel as a couple, family or group, or choose a private tour for you and your friends. Whether you opt for a 7-night or 10-day Umrah package, get a custom-made, no-obligation quote from our travel operators today.",
    },
    highlights: {
      eyebrow: "Spiritual highlights",
      headingBefore: "From Tawaf to Rawdah — Sacred Highlights Without the ",
      headingAccent: "Stress",
      description:
        "Let Shery Travels take you to Islamic landmarks while you stay near the holy mosques in Makkah and Madinah. Get personalised itineraries and dedicated travel help at every step.",
      items: [
        { title: "Ziyarat Tours", body: "Walk through Islamic history and visit Jabal al-Noor, the Cave of Hira and Mount Uhud. Our guided support at other holy places enriches your Umrah trip." },
        { title: "Nearby Hotels", body: "Easily attend your prayers and visit the holy mosques with our packages featuring comfortable stays at Dar Al Eiman Grand, Al Kiswah Towers and Makkah Tower Residences." },
        { title: "Personalised Umrah Itineraries", body: "Get enough time for salah, recitation of the Quran and duas. Our experts listen to your wishes and make the right arrangements ahead of time." },
        { title: "End-to-End Care", body: "Shery Travels ensures your time is spent on Ibadah — offering end-to-end guidance and support and handling every small matter." },
      ],
    },
    cta: {
      eyebrow: "Plan your Umrah",
      headingBefore: "Plan, Customise & Confirm Your Umrah Package in ",
      headingAccent: "Minutes",
      description:
        "Tell our UK-based Umrah travel specialists when you plan to travel and who will accompany you. They will suggest a suitable package before booking and handle flights, hotel bookings, intercity transfers and all required documentation.",
    },
    faq: {
      intro: "Here are answers to common questions about our Umrah packages. Contact our team for anything else.",
      items: [
        { q: "What is the average price for Umrah from the UK?", a: "Umrah prices vary depending on flights, hotel type, dates and stay duration. Our packages start from £549. For more details, contact our team." },
        { q: "What is the cost of a 7-day Umrah package from the UK?", a: "Prices change depending on the country you travel from, the hotel rating, flights and room booking. Make a special request for a 7-day package quote." },
        { q: "What does an Umrah package include?", a: "Inclusions vary by package and can include return flights, hotel accommodation, visa assistance, airport transfers and intercity travel." },
        { q: "Which is the cheapest month to perform Umrah?", a: "Prices fluctuate with the season. Travelling outside Ramadan and UK school holidays may offer more affordable options. Contact our team for details." },
        { q: "What is the best time to book an Umrah in the year?", a: "You can book an Umrah package as soon as you plan it to get fair prices. For more details, our team can guide you." },
        { q: "What's included in a 3-star Umrah package at Shery Travels?", a: "Our 3-Star Umrah deal includes a 7-night stay (4 Makkah / 3 Madinah), visa and transport, and a comfortable stay at nearby hotels." },
        { q: "Do you offer 4-star Umrah packages?", a: "Yes, our 4-star Umrah packages offer a 10-night premium-comfort stay (5 Makkah / 5 Madinah), with complete support for visa documentation and intercity transport." },
        { q: "Can I book a 5-star luxury or VIP Umrah package?", a: "Yes! Shery Travels offers premium 5-star Umrah packages featuring luxury accommodation, added comfort and exclusive services for a more personalised pilgrimage." },
        { q: "Can I make adjustments to my Umrah package?", a: "Yes, you can customise your travel dates, hotel category, room configuration, departure city and length of stay." },
        { q: "Can I perform Umrah during Ramadan or UK school holidays?", a: "Yes, enquiries about Ramadan and school-holiday packages are welcome. We recommend booking early as demand is high during the season." },
      ],
    },
    meta: {
      title: "Avail best Umrah Packages From UK at affordable prices",
      description: "Find budget-friendly Umrah packages from UK that offer customisation, comfort and convenience under one roof — Shery Travels.",
    },
  },

  "3-star": {
    heroIntro: [
      "Have a budget-friendly 3-Star Umrah package with perfect hotels in Makkah and Madinah by Shery Travels. Whether you are a solo traveller or planning with friends or family, our deals for 7 nights start from £449. Select the ideal one for your spiritual journey from a variety of packages available. Our skilled operators provide proper assistance, including visa services, airport transfers and the best accommodation.",
    ],
    packages: {
      eyebrow: "Explore our deals",
      headingBefore: "Pick Your Perfect 3-Star Umrah Package UK in ",
      headingAccent: "Minutes",
      description: "Choose from 7 nights in double, triple or quad rooms — for individuals, couples and families.",
    },
    custom: {
      title: "Customise Your Umrah for Total Peace of Mind",
      accent: "Mind",
      description:
        "Get your choices prioritised now. Select your airline, hotel stays and transport vehicles to your own preferences, from start to end.",
    },
    why: {
      eyebrow: "Your sacred journey",
      headingBefore: "Why Choose Our Trusted 3-Star Umrah Packages ",
      headingAccent: "2027?",
      description:
        "Our decade-long experience and dedication to providing every facility to Umrah pilgrims have made us a top travel partner in the UK. We are supported by IATA, authorised by Nusuk and fully endorsed by the Ministry of Hajj & Umrah. We offer not only services but a commitment to an effortless sacred journey.",
      cards: [
        { Icon: Wallet, title: "Transparent Pricing", body: "The prices of all our inclusive Umrah and Hajj packages are clearly stated — there are no extra or hidden charges during or after Umrah. You get essential comforts with no surprises." },
        { Icon: Users, title: "Guided Group Travel", body: "Performing Umrah with friends and family builds a deeper bond and creates memories. Our dedicated scholars (Mutawif) ensure group assistance at every step, and our rates are very pocket-friendly." },
        { Icon: BedDouble, title: "Haram-Side Hotels", body: "With Shery Travels you stay within easy walking distance of Masjid al-Haram and Al-Masjid an-Nabawi. This saves your energy for daily prayers, Tawaf and Sa'i, so you focus on Ibadah without discomfort." },
        { Icon: CarFront, title: "Intercity Transfers", body: "Whether it is airport pickups, travelling from Makkah to Madinah, or visiting sacred places, we provide air-conditioned coaches and GMC vehicles with experienced, English-speaking drivers." },
      ],
    },
    explore: {
      eyebrow: "Keep exploring",
      headingBefore: "Which 4-Star, 5-Star or Group Umrah Package Fits Your Journey ",
      headingAccent: "Best?",
      description:
        "There are not only 3-Star deals at Shery Travels. Explore the wide range of our packages — 4-star comfort stays, 5-Star Haram-view suites, and guided Ramadan Umrah group packages. Assess your needs and compare all the tiers before booking.",
    },
    highlights: {
      eyebrow: "Spiritual highlights",
      headingBefore: "Sacred Ziyarah Sites & Spiritual Highlights that Enrich Your ",
      headingAccent: "Umrah",
      description:
        "Visiting Jabal al-Noor, Mount Uhud, Masjid Quba, Jannat al-Baqi and other holy places gives immense satisfaction to pilgrims — and when these tours are guided, Umrah becomes more memorable. Our expert guides stay with you and provide historical context step by step, so you grasp the deep meaning of every moment.",
      items: [
        { title: "Book With Just a 30% Deposit", body: "Your dream of performing Umrah becomes reality — book your package with the lowest initial deposit. Pilgrims do not have to be financially drained upfront. Pay in instalments and feel the peace of mind." },
        { title: "Direct Flights & Custom Group Umrah", body: "Long flights drain energy and are often time-consuming. Shery Travels arranges direct flights for those who prefer them, and can customise the whole package for solo and group Umrah journeys." },
        { title: "Extend Your 3-Star Stay", body: "We offer the flexibility to customise your 3-Star package. You can stay longer than 10 nights if you do not wish to leave the Haram — rigid return dates will not stand between you and Ibadah." },
        { title: "Air-Conditioned VIP Transport", body: "Travel smoothly between Jeddah, Makkah and Madinah in modern, climate-controlled vehicles driven by punctual, English-speaking chauffeurs. Enjoy stress-free airport transfers and Ziyarah tours tailored around your schedule." },
      ],
    },
    cta: {
      eyebrow: "Excel your Umrah journey",
      headingBefore: "Ready to Begin Your 3-Star Umrah ",
      headingAccent: "Journey?",
      description:
        "Choosing a 3-Star Umrah package in 2027 is a smart decision — you prioritise budget and comfort at the same time. After finding a suitable deal, talk to our Umrah advisors and share the details. Let our team handle the rest.",
    },
    faq: {
      intro: "Taking the first step toward the House of Allah is a blessing — and trusting Shery Travels makes it more memorable. Here are short answers to your questions.",
      items: [
        { q: "How much does a 7-day Umrah package cost at Shery Travels?", a: "Our 3-Star Umrah package for quad rooms starts from £549. The price also depends on travel dates, departure airport, room sharing and the number of pilgrims." },
        { q: "How much does a 3-star triple-room Umrah package cost?", a: "Our 3-star Umrah package starts from £449. For customisation and more details, talk to our experts." },
        { q: "What is the difference between 3-, 4- and 5-star Umrah packages?", a: "Our 3-star bundle offers clean, budget stays (10–15 min walk or shuttle); 4-star is closer (5–10 min walk); 5-star sits right on the Haram's doorstep." },
        { q: "Is a 3-star Umrah package worth it?", a: "Yes — it is completely budget-friendly and gives you premium comfort with logistical support at unbeatable value." },
        { q: "Will flights be direct or indirect?", a: "It depends on flight availability, but our operators can arrange it according to your wish and priority." },
        { q: "What is included in a 3-star Umrah package?", a: "A 3-star Umrah package includes return UK flights, Saudi Umrah visas, 3-star hotels in Makkah and Madinah, airport pickups, intercity transfers and guided Ziyarah." },
        { q: "How far are 3-star hotels from the Haram?", a: "Typically, 3-star hotels near the Haram are a 10–15 minute walk away. Free 24/7 shuttle buses reach the destination in less than 10 minutes." },
        { q: "Are your UK Umrah packages ATOL protected?", a: "Yes, all flight-inclusive bookings with Shery Travels are 100% ATOL protected." },
        { q: "Can we customise our dates and UK departure airport?", a: "Yes — you can customise your Umrah package. Whether your trip length is 6, 10 or 14 nights, share your choices and ask for more details from our travel advisors." },
        { q: "When is the cheapest time to book a 3-star Umrah from the UK?", a: "Umrah package rates are more economical in off-peak months like September to November and January. In Ramadan and UK school holidays, rates are higher." },
      ],
    },
  },

  "4-star": {
    heroHead: { before: "Effortless Devotion with All-Inclusive 4-Star Umrah ", accent: "Packages" },
    heroIntro: [
      "Now get rid of the stress of juggling visas, unreliable transport, or distant hotel stays on your Umrah journey. Shery Travels brings 4-Star Umrah packages UK — solving your problems and ensuring seamless visa documentation, nearby hotel stays, and comfortable intercity transport. Stay focused on Allah and let the experts handle the rest.",
    ],
    packages: {
      eyebrow: "Explore our deals",
      headingBefore: "Compare and Select Your Ideal 4-Star Umrah ",
      headingAccent: "Package",
      description:
        "Prices should not stand between you and a sacred Umrah journey. Our 4-Star Umrah packages 2027 offer the premium comfort you expect: 10 nights (5 in Makkah, 5 in Madinah) with free visa documentation and transport, from £695. Compare and choose the package that suits you best.",
    },
    custom: {
      title: "Build a Custom 4-Star Umrah Package From UK",
      accent: "UK",
      description:
        "To avoid any unpleasant experience, Shery Travels offers Umrah package customisation — extend your stay and choose desirable hotels at reasonable prices. Simply fill in the form on the site, get confirmation from our skilled agents, and enjoy active support via WhatsApp, email, phone calls and social media throughout your journey.",
    },
    why: {
      eyebrow: "Why pilgrims trust us",
      headingBefore: "Why Pilgrims Trust Us for Their 10-Night Umrah ",
      headingAccent: "Package",
      description:
        "Many spiritual trips get ruined by last-minute unavailability of vehicles, flight delays, hotel switches and hidden fees. British Muslims believe in us because they experience zero stress on their prayer mat and on their trip. Our honest, upfront pricing and 24/7 UK and Saudi support make us distinctive travel partners.",
      cards: [
        { Icon: Wallet, title: "Affordability & Price Clarity", body: "Clearly stated prices for the 10-day Umrah package, with low starting deposits of up to 30%, easy payment in instalments, and no hidden or extra charges — the peace of mind you deserve." },
        { Icon: Users, title: "Group & Family Umrah Bookings", body: "For those planning Umrah with family and friends, we coordinate flights and arrange adjacent rooms for elderly parents, children and disabled persons. Our experts give constant guidance and support, with wheelchairs available, to make your trip easy and comfortable." },
        { Icon: FileCheck2, title: "Easy & Hassle-Free Booking", body: "Booking your Umrah package doesn't have to be complicated. Complete our booking form with your travel details and our team will guide you through the next steps with minimal paperwork. Pre-booking can save you on flight charges." },
        { Icon: Headset, title: "Support Every Step of the Way", body: "Need help before or during your pilgrimage? Our team reaches you through WhatsApp, phone calls, social media, email and text messages, answering your questions and guaranteeing ongoing travel support." },
      ],
    },
    explore: {
      eyebrow: "Keep exploring",
      headingBefore: "Explore More Tailored Umrah & Hajj ",
      headingAccent: "Packages",
      description:
        "The right Umrah itinerary makes all the difference. Whether you are looking for a 14-day Umrah package or 3-Star to 4-Star upgrades, Shery Travels offers an ideal match.",
    },
    highlights: {
      eyebrow: "Spiritual highlights",
      headingBefore: "Spiritual & Cultural Highlights Included in Every ",
      headingAccent: "Journey",
      description:
        "Pilgrims often feel rushed while visiting holy places during Umrah and miss their momentous meaning. Now experience unhurried worship with scholar-led help during all Ziyarah. Our 10-day Umrah package helps you walk through Mount Arafat, Quba Mosque, Uhud and other holy places.",
      items: [
        { title: "Prime Haram-Side Stays", body: "With our 4-Star package, save your energy for Tawaf and Tahajjud — you do not have to walk under the burning sun. Step out of the hotel lobby and you arrive at your destination." },
        { title: "Unhurried Umrah Itineraries", body: "With our 10-night Umrah package, pilgrims find the soulful stillness and calmness they came for. This deal provides balanced days and nights to feel every moment of connection with Allah." },
        { title: "24/7 On-Ground Support", body: "Sleep peacefully before departure as our Umrah experts handle visa paperwork, changing Nusuk permit rules, hotel bookings, transport and more. They are with you at every step." },
      ],
    },
    cta: {
      eyebrow: "Plan your Umrah",
      headingBefore: "Your Sacred 4-Star Umrah Starts ",
      headingAccent: "Here",
      description:
        "Prices rise in peak season and Haram-adjacent rooms get booked early. Waiting will cost you on price and location. Lock in your planned Umrah — share your details with us and you'll be set to go.",
    },
    faq: {
      intro: "To remove any confusion, here are a few answers to your questions.",
      items: [
        { q: "How much does a 4-star Umrah package cost?", a: "Our 4-Star Umrah package for a quad room starts from £878. The cost also depends on travel dates, airline, and peak seasons like Ramadan or UK school holidays." },
        { q: "What is the difference between a 3-star and 4-star Umrah package?", a: "Both offer premium comfort. The two main differences: the 3-Star package is for 7 days and the 4-Star package is for 10 days, and in the 4-Star deal the hotels are nearer the Haram. For more personalisation, ask our team." },
        { q: "How much is a 4-star Umrah package for 4 people?", a: "At Shery Travels you get affordability with comfort. For four people, you can book a 4-star Umrah package from just £878. The cost varies and depends on several other factors." },
        { q: "How far are 4-star hotels from the Haram?", a: "The hotels are a few metres from the Haram — you can reach your destination on foot." },
        { q: "Are direct flights from the UK included?", a: "Yes, you can choose direct flights (Saudia / British Airways). Talk to our Umrah agents to learn more." },
        { q: "Is your Umrah Nusuk-supported?", a: "Yes. All our Umrah packages are Nusuk-supported." },
        { q: "How are airport and intercity transfers arranged?", a: "Our private, air-conditioned vehicles with English-speaking drivers are available for airport and inter-city transfers." },
        { q: "Are Ziyarah tours included in a 4-star package?", a: "Yes. Guided Ziyarah tours to key historical sites in both Makkah and Madinah are included, with an English-speaking driver." },
        { q: "Are 4-star Umrah packages from the UK ATOL protected?", a: "Yes. All of our Umrah packages are fully ATOL-protected." },
      ],
    },
    meta: {
      title: "Lock in 4-Star Umrah Packages UK at Shery Travels",
      description: "Explore, compare and book 4-Star Umrah packages UK for 2027, starting from only £695. The 10-day offer is available for quad, triple and double rooms.",
    },
  },

  "5-star": {
    heroHead: { before: "Luxury & Serenity with Our 5-Star Umrah ", accent: "Packages" },
    heroIntro: [
      "Our all-inclusive 5-Star Umrah packages fulfil the spiritual purpose by offering a seven-night luxury stay by the Haram. You spend three days in Madinah and four days in Makkah for only £1095. This top-notch deal guarantees lavishness where every step is seamlessly managed, from start to end.",
    ],
    packages: {
      eyebrow: "Explore our deals",
      headingBefore: "Select the Best Suitable 5-Star Umrah ",
      headingAccent: "Package",
      description:
        "Our prestigious curated options include quad, triple and double room sharing with a seven-day stay at the nearest hotels. Once you book with Shery Travels, we keep you informed with regular updates right up to your departure. Enjoy extra care for disabled and elderly individuals with advanced, customised booking options.",
    },
    custom: {
      title: "Design Your Own Perfect Umrah",
      accent: "Umrah",
      description:
        "Umrah travel needs vary from person to person. Although each package covers your visa, flights, hotel stay and transport, we also prioritise your needs and offer customisation. Choose hotels, vehicles and staying duration of your own choice.",
    },
    why: {
      eyebrow: "The UK's most reliable choice",
      headingBefore: "The UK's Most Reliable Choice for 5-Star ",
      headingAccent: "Umrah",
      description:
        "Relying on our VIP Umrah package means no broken promises or last-minute travel stress. Every step is carefully handled by dedicated team members. Whether you are travelling alone or with elderly and disabled persons, you get proper guidance and support until you reach home.",
      cards: [
        { Icon: Wallet, title: "True 5-Star Value, Honestly Priced", body: "First-class luxury Umrah deals often come with extra or hidden costs that strain you financially. At Shery Travels, you get transparent, clear pricing along with notifications and upgrades via text." },
        { Icon: FileCheck2, title: "Simple & Easy Umrah Booking", body: "Book your Umrah by simply filling in the form on our site. There is no heavy documentation or irrelevant questions. Right after you submit the details, our Umrah travel experts will contact you for confirmation." },
        { Icon: Users, title: "Group & Family Pilgrimage Deals", body: "Why take on every responsibility while planning Umrah with friends and family? Whether it is flights, adjacent rooms, or transport for children and elderly pilgrims, our operators are with you." },
        { Icon: CarFront, title: "VIP Chauffeur & Quick Transfers", body: "Waiting for hours at airports and on crowded buses overshadows the time you should spend worshipping Allah. With our 5-Star comfort, travel between Jeddah, Makkah and Madinah is easy and completely classic." },
      ],
    },
    explore: {
      eyebrow: "Keep exploring",
      headingBefore: "Luxury Umrah Packages With Utmost ",
      headingAccent: "Customisation",
      description:
        "It's 2027 — are you still wasting time assessing travel durations, seasonal deals, vehicle selection and hotel options? Have a look at our simple, clear 5-Star Umrah packages to find your perfect match.",
    },
    highlights: {
      eyebrow: "Sacred moments",
      headingBefore: "Sacred Moments & Spiritual ",
      headingAccent: "Ziyarats",
      description:
        "A truly fulfilling pilgrimage is above and beyond hotel comfort — it is about visiting holy places and reviving Islamic history. Enrich your Umrah journey with our premium package and be at the most sacred places.",
      items: [
        { title: "Flexible Umrah Payment Plans", body: "Secure your Umrah package with an initial 30% deposit and spread the remaining cost through manageable instalments. Those who pre-book with Shery Travels can secure better prices." },
        { title: "Experience Calmness & Deep Devotion", body: "A longer trip helps pilgrims maintain their spiritual rhythm. A rigid tourist timetable gives little time for long duas, Tawaf and soulfulness — now you get plenty of time for devoted worship." },
        { title: "Non-Stop Travel Support", body: "Tracking visa rules, Nusuk permits and other micro-management can overwhelm anyone. Our UK and Saudi teams coordinate effortlessly for a smooth journey and assist you via WhatsApp, phone calls and email." },
      ],
    },
    cta: {
      eyebrow: "Get in touch with us",
      headingBefore: "Begin Your 5-Star Umrah Package Journey ",
      headingAccent: "Today",
      description:
        "Peak Haram-view hotel rooms and direct flights get booked fast, especially during school holidays and Ramadan. To save money, get in touch with our team for a free consultation. Plan, communicate and enjoy the journey to the House of Allah.",
    },
    faq: {
      intro: "Here are short answers to your questions about our 5-Star Umrah package. For detailed enquiries, get in touch with our team.",
      items: [
        { q: "What are the options for 5-star Umrah packages?", a: "In our 5-star Umrah packages you spend 7 nights (4 in Makkah, 3 in Madinah) at hotels within walking distance of the Haram. The deal also includes help with visa documentation and transport." },
        { q: "What is the difference between a 4-star and 5-star Umrah package?", a: "Both are designed for super comfort and premium luxury, but in the 5-star deal you stay at step-from-the-Haram flagship hotels. In the 4-star package, pilgrims walk 10–15 minutes to reach the Haram." },
        { q: "How far are the hotels from the Haram in the 5-star package?", a: "Most 5-star hotels are 0–300 metres (a 1–5 minute walk) from the Holy Mosques in Makkah and Madinah." },
        { q: "Can we customise a 5-star Umrah package UK?", a: "Yes, you can contact the experts at Shery Travels to learn about customisation and charges." },
        { q: "Are your 5-star Umrah packages ATOL protected?", a: "Yes, all flight-inclusive UK packages are 100% ATOL protected for complete financial safety." },
        { q: "Does the package support a Saudi Umrah visa?", a: "Yes, all packages support a Saudi Umrah visa." },
        { q: "Are your 5-star hotels suitable for elderly pilgrims and wheelchair users?", a: "Yes, all 5-star hotels offer step-free Haram access, wheelchair availability and accessible rooms for effortless movement." },
        { q: "Can I pay for my 5-star Umrah package in instalments?", a: "Yes — make a minimal deposit of around 30% of your Umrah deal and then pay for the services over time." },
        { q: "Do you provide on-ground support in Saudi Arabia?", a: "Yes, you receive 24/7 WhatsApp and phone support from our dedicated Makkah and Madinah ground team throughout your pilgrimage." },
        { q: "Is your 5-Star Umrah package Nusuk-supported?", a: "Yes, all our Umrah packages, including the 5-star package, are Nusuk-supported." },
      ],
    },
    meta: {
      title: "Enjoy a stay at Haram-view hotels with 5-Star Umrah Packages",
      description: "Save your money, time and energy with our 5-Star Umrah package starting from only £1095. Compare all deals and select the most suitable one.",
    },
  },
};

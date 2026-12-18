
export interface NavChild {
  href: string;
  label: string;
}

// Discriminated on `children` so consumers (Header.jsx) narrow correctly:
// a link-style item always has a real `href`, a dropdown-style item never
// does (its `href` is null and it carries `children` instead).
export type NavItem =
  | { href: string; label: string; children?: undefined }
  | { href: null; label: string; children: NavChild[] };

export const navItems: NavItem[] = [
  { href: "/events", label: "Attend Events" },
  { href: "/host-at-rorum", label: "Host at RORUM" },
  {
    href: null,
    label: "Services",
    children: [
      { href: "/catering", label: "Catering" },
      { href: "/event-decoration", label: "Decoration" },
    ],
  },
  {
    href: null,
    label: "Community",
    children: [
      { href: "/community-membership", label: "WECODA membership" },
      { href: "/volunteer", label: "Volunteer with us" },
      { href: "/work-with-us", label: "Work with us" },
    ],
  },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export interface PageMeta {
  href: string;
  title: string;
  description: string;
}

export const pages: PageMeta[] = [
  {
    href: "/",
    title: "Home",
    description:
      "RORUM is a warm Copenhagen space for meaningful events, hosted gatherings and community experiences.",
  },
  {
    href: "/events",
    title: "Events",
    description:
      "Discover upcoming RORUM events, workshops and intimate community gatherings.",
  },
  {
    href: "/host-at-rorum",
    title: "Host at RORUM",
    description:
      "Host workshops, meetings and intimate gatherings at RORUM.",
  },
  {
    href: "/catering",
    title: "Catering",
    description:
      "Warm Scandinavian catering for workshops, meetings and intimate events.",
  },
  {
    href: "/event-decoration",
    title: "Space Decoration",
    description:
      "Thoughtful table settings, florals and atmosphere styling for RORUM events.",
  },
  {
    href: "/community-membership",
    title: "Community Membership",
    description:
      "Join the RORUM community for events, collaboration and practical creative support in Copenhagen.",
  },
  {
    href: "/volunteer",
    title: "Volunteer With Us",
    description:
      "Join the RORUM community as a volunteer for events and hospitality moments.",
  },
  {
    href: "/work-with-us",
    title: "Work With Us",
    description:
      "Collaborate with RORUM as a facilitator, chef, creative partner or event professional.",
  },
  {
    href: "/about",
    title: "About",
    description:
      "Learn about RORUM, a small curated ground-floor creative and event space in Copenhagen.",
  },
  {
    href: "/contact",
    title: "Contact",
    description:
      "Contact RORUM for event inquiries, space booking and collaborations in Copenhagen.",
  },
  {
    href: "/faq",
    title: "FAQ",
    description:
      "Answers about RORUM events, hosting, booking, services and volunteering.",
  },
  {
    href: "/terms",
    title: "Terms",
    description: "Terms for using the RORUM MVP website and booking inquiries.",
  },
  {
    href: "/privacy-policy",
    title: "Privacy Policy",
    description:
      "How RORUM handles inquiry and contact information for the MVP website.",
  },
  {
    href: "/cookie-policy",
    title: "Cookie Policy",
    description: "Plain-language cookie policy for the RORUM website.",
  },
];

export interface PackageTier {
  title: string;
  price: string;
  items: string[];
  /** Stable identifier for the `?package=` deep-link / form-selector value — never the (renameable) title. Deterministic per position since this static fallback array is never manager-edited. */
  value: string;
}

export const packages: { booking: PackageTier[] } = {
  booking: [
    {
      value: "package0",
      title: "Morning session",
      price: "Price: 2000 kr. ex VAT",
      items: [
        "08:30 - 12:30",
        "Suitable for focused meetings, workshops, and small group sessions.",
        "Up to 12 guests",
        "Croissant & juice: 90 kr. / person",
      ],
    },
    {
      value: "package1",
      title: "Afternoon session",
      price: "Price: 2000 kr. ex VAT",
      items: [
        "13:00 - 17:00",
        "A flexible format for presentations, workshops, and team meetings.",
        "Up to 12 guests",
        "Fruit and snacks: 90 kr. / person",
      ],
    },
    {
      value: "package2",
      title: "Full day session",
      price: "Price: 3700 kr. ex VAT",
      items: [
        "09:00 - 17:00",
        "For longer sessions requiring time, structure, and continuity.",
        "Up to 12 guests",
        "Lunch and snacks: 280 kr. / person",
      ],
    },
  ],
};

export type FaqEntry = [question: string, answer: string];
export type FaqData = Record<string, FaqEntry[]>;

export const faqs: FaqData = {
  Events: [
    [
      "How do I book a ticket?",
      "Open the event you are interested in and follow the booking details listed there.",
    ],
    [
      "Are events in English?",
      "The MVP event list includes language on every card. Most community events can be hosted in English.",
    ],
  ],
  "Host at RORUM": [
    [
      "Can I host my own event at RORUM?",
      "Yes. Send the Host at RORUM inquiry form with your format, audience and preferred dates.",
    ],
    [
      "Do you help promote hosted events?",
      "For selected collaborations, RORUM can support with listing, visuals and community channels.",
    ],
    [
      "What is the cancellation policy?",
      "MVP policy copy is indicative. Final booking terms should be confirmed before launch.",
    ],
  ],
  Services: [
    [
      "Can catering be added to any booking?",
      "Most bookings can include coffee, light breakfast, lunch boards or evening bites depending on date and group size.",
    ],
    [
      "Do you style events outside RORUM?",
      "For the MVP, styling inquiries are focused on RORUM events, but collaboration requests can be submitted.",
    ],
  ],
  Volunteering: [
    [
      "What do volunteers do?",
      "Volunteers may help with guest welcome, room reset, light hosting and event support.",
    ],
    [
      "Is volunteering paid?",
      "Volunteer roles are community-based. Paid work and collaborations should use the Work With Us form.",
    ],
  ],
};

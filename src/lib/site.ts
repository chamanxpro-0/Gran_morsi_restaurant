export const SITE = {
  name: "Gran Morsi",
  tagline: "Modern Italian · Tribeca",
  addressLines: ["22 Warren Street", "Tribeca, New York, NY 10007"],
  addressShort: "22 Warren St · Tribeca",
  phone: "+1 212 577 2725",
  phonePretty: "212.577.2725",
  phoneHref: "tel:+12125772725",
  email: "info@granmorsi.com",
  hours: [
    { days: "Monday — Friday", time: "4:00 PM – 10:30 PM" },
    { days: "Saturday — Sunday", time: "5:00 PM – 10:30 PM" },
  ],
  aperitivo: {
    days: "Monday – Friday",
    time: "4:00 – 6:00 PM",
    detail: "$14 cocktails & bar bites at the bar",
  },
  transit: [
    { line: "2 · 3", stop: "Park Place" },
    { line: "R · W", stop: "City Hall" },
    { line: "4 · 5 · 6", stop: "Brooklyn Bridge" },
    { line: "A · C", stop: "Chambers Street" },
  ],
  links: {
    menu: "https://www.granmorsi.com/menu",
    reservations: "https://www.granmorsi.com",
    instagram: "https://www.instagram.com/granmorsi",
    directions:
      "https://www.google.com/maps/search/?api=1&query=Gran+Morsi+22+Warren+St+New+York+NY+10007",
  },
} as const;

export const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Plates", href: "#plates" },
  { label: "Menu", href: "#menu" },
  { label: "Aperitivo", href: "#aperitivo" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
] as const;

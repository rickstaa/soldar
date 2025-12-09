export type FooterLinkSection = {
  title: string;
  links: { label: string; href: string }[];
};

export const footerLinks: FooterLinkSection[] = [
  {
    title: "Product",
    links: [
      { label: "Solutions", href: "/dashboard/solutions" },
      { label: "Builder", href: "/dashboard/builder" },
      { label: "Pricing", href: "#pricing" },
      { label: "Docs", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

export const socialLinks = [
  { label: "X", href: "https://twitter.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

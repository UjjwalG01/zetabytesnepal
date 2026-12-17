export const SITE = {
  name: "Zetabytes Nepal",
  tagline: "Smart Operation, Smarter Decisions",
  phone: "9716801616",
  phoneDisplay: "+977 971-6801616",
  whatsapp: "9716801616",
  email: "info@zetabytesnepal.com.np",
  address: "Chabahil-07, Kathmandu, Nepal",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61591654724497",
    instagram: "https://www.instagram.com/zetabytenepal/",
    linkedin: "#",
    youtube: "https://www.youtube.com/",
    twitter: "https://www.x.com/",
  },
} as const;

export const PRODUCTS = [
  { slug: "shaurya-school", name: "Shaurya Software", tag: "School Operation Management System" },
  // { slug: "student-portal", name: "Student/Parent App", tag: "Custom Institution Portals" },
  // { slug: "shaurya-mobile", name: "Shaurya Mobile", tag: "Gym & mobile Management" },
  // { slug: "zean-member-app", name: "Zean Member App", tag: "Gym Member App" },
] as const;

export type ProductSlug = (typeof PRODUCTS)[number]["slug"];

export const SITE_URL = "https://zetabytesnepal.com.np"

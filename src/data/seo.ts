import { landingPages } from "./landingPages";

// Page title, description and web address for every page on the site.
// Google shows these in search results, so edit them here.

export const SITE_URL = "https://www.tutoringmaths.com";

export type PageMeta = { title: string; description: string };

export const pageMeta: Record<string, PageMeta> = {
  "/": {
    title: "MATHLETE | Online Maths & Vedic Maths Classes for School Students",
    description:
      "Online Mathematics and Vedic Maths classes for Classes 6–10, aligned to ICSE, CBSE and IB. Concept-based teaching, personalised attention and a free demo class.",
  },
  "/about": {
    title: "About MATHLETE and Muskan Taneja | Online Maths Teacher",
    description:
      "Meet Muskan Taneja, a Mathematics teacher with 9+ years of experience (M.Sc. Mathematics, B.Ed.), teaching concept-based online Maths and Vedic Maths classes.",
  },
  "/courses": {
    title: "Online Maths & Vedic Maths Courses for Classes 6–10 | MATHLETE",
    description:
      "Explore school Maths for Classes 6 to 10 (ICSE, CBSE, IB) and Vedic Maths. Small batches, 1-on-1 sessions, doubt solving and a free demo class.",
  },
  "/school-maths": {
    title: "Online School Maths Classes for Classes 6–10 | MATHLETE",
    description:
      "Live online Maths classes for Classes 6 to 10 aligned to ICSE, CBSE and IB, with small batches, weekly practice and doubt solving. Book a free demo class.",
  },
  "/vedic-maths": {
    title: "Online Vedic Maths Classes for Kids | MATHLETE",
    description:
      "Live online Vedic Maths classes for kids in Classes 4 to 10. Learn faster calculation, stronger mental maths and number confidence. Book a free demo class.",
  },
  "/faq": {
    title: "FAQs: Online Maths & Vedic Maths Classes | MATHLETE",
    description:
      "Answers to common questions about MATHLETE's online Maths and Vedic Maths classes: boards, batches, class length, demo classes and enrolment.",
  },
  "/contact": {
    title: "Book a Free Demo Class | MATHLETE",
    description:
      "Book a free demo class or contact MATHLETE on WhatsApp, phone or email to ask about online Maths and Vedic Maths classes for Classes 6 to 10.",
  },
  ...Object.fromEntries(
    landingPages.map((p) => [p.path, { title: p.metaTitle, description: p.metaDescription }])
  ),
};

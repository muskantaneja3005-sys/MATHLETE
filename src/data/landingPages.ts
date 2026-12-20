import type { FAQItem } from "./siteConfig";

// Search-focused landing pages. Each one has its own web address, page title
// and description so Google can list it separately.

export type LandingPageData = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  intro: string;
  coverHeading: string;
  coverSupporting?: string;
  topics: { title: string; items: string[] }[];
  workHeading: string;
  points: string[];
  faqs: FAQItem[];
  related: { label: string; to: string }[];
  ctaHeading: string;
  ctaSupporting: string;
};

export const landingPages: LandingPageData[] = [
  {
    path: "/online-icse-maths-class-10",
    metaTitle: "Online ICSE Maths Classes for Class 10 | MATHLETE",
    metaDescription:
      "Live online ICSE Class 10 Maths classes with concept-based teaching, doubt solving, weekly practice and board exam preparation. Book a free demo class.",
    eyebrow: "ICSE · Class 10",
    heading: "Online ICSE Maths Classes for Class 10",
    intro:
      "Live, interactive Mathematics classes for ICSE Class 10 students, built around conceptual clarity, regular practice and focused board exam preparation.",
    coverHeading: "What the Class 10 classes cover",
    coverSupporting: "Topics follow the CISCE Class 10 Mathematics syllabus.",
    topics: [
      {
        title: "Commercial Mathematics",
        items: ["GST", "Banking", "Shares and Dividends"],
      },
      {
        title: "Algebra",
        items: [
          "Linear Inequations",
          "Quadratic Equations",
          "Ratio and Proportion",
          "Factorisation of Polynomials",
          "Matrices",
          "Arithmetic and Geometric Progression",
          "Coordinate Geometry",
        ],
      },
      {
        title: "Geometry",
        items: ["Similarity", "Loci", "Circles"],
      },
      {
        title: "Trigonometry, Mensuration and Data",
        items: ["Trigonometry", "Mensuration", "Statistics", "Probability"],
      },
    ],
    workHeading: "How the classes work",
    points: [
      "Small group batches (maximum 6 students) or 1-on-1 sessions",
      "Hourly live sessions with a digital whiteboard",
      "Dedicated doubt-solving sessions",
      "Weekly worksheets and structured practice",
      "Practice with previous years' question patterns",
      "A 4-month crash course is available",
      "Regular progress updates for parents",
    ],
    faqs: [
      {
        question: "Are the classes live?",
        answer:
          "Yes. Classes are live and interactive, not pre-recorded, with a digital whiteboard and screen sharing for worked examples.",
      },
      {
        question: "Do the classes follow the ICSE Class 10 syllabus?",
        answer:
          "Yes. Classes are designed to align with the ICSE Mathematics syllabus, with focused preparation for the board examination.",
      },
      {
        question: "Are there group classes or only 1-on-1?",
        answer:
          "Both are available: small-batch group classes with a maximum of 6 students, and 1-on-1 sessions for students who want more individual attention.",
      },
      {
        question: "How long is each class?",
        answer: "Each class is 1 hour.",
      },
      {
        question: "Is there a crash course for Class 10?",
        answer: "Yes, a 4-month crash course is available for Class 10.",
      },
      {
        question: "Is there a free demo class?",
        answer:
          "Yes. You can attend a free demo class to see the teaching approach before deciding to enrol.",
      },
    ],
    related: [
      { label: "School Maths for Classes 6 to 10", to: "/school-maths" },
      { label: "Online Maths tuition for IB students", to: "/online-ib-maths-tuition" },
      { label: "Vedic Maths classes for kids", to: "/vedic-maths" },
    ],
    ctaHeading: "Ready to Prepare for Class 10 Maths?",
    ctaSupporting: "Book a free demo class to see how the classes work.",
  },
  {
    path: "/online-ib-maths-tuition",
    metaTitle: "Online Maths Tuition for IB Students | MATHLETE",
    metaDescription:
      "Live online Maths tuition for IB students in Classes 6 to 10, with concept-based teaching, personalised attention and doubt solving. Book a free demo class.",
    eyebrow: "IB · Classes 6 to 10",
    heading: "Online Maths Tuition for IB Students",
    intro:
      "Live, interactive Mathematics classes for IB students in Classes 6 to 10, adapted to what your child's school requires and focused on understanding concepts rather than memorising methods.",
    coverHeading: "What the classes cover",
    coverSupporting:
      "Classes are adapted to IB Mathematics requirements. Share your child's grade and school syllabus when you book the demo.",
    topics: [
      {
        title: "Number and Algebra",
        items: [
          "Number sense and arithmetic",
          "Algebraic expressions and equations",
          "Patterns and sequences",
        ],
      },
      {
        title: "Geometry and Trigonometry",
        items: [
          "Angles, shapes and geometric reasoning",
          "Coordinate geometry",
          "Trigonometry in senior classes",
        ],
      },
      {
        title: "Statistics and Probability",
        items: ["Data handling and statistics", "Probability"],
      },
      {
        title: "Problem Solving",
        items: [
          "Applying concepts to unfamiliar questions",
          "Clear, step-by-step working",
        ],
      },
    ],
    workHeading: "How the classes work",
    points: [
      "Small group batches (maximum 6 students) or 1-on-1 sessions",
      "Hourly live sessions with a digital whiteboard",
      "Dedicated doubt-solving sessions",
      "Weekly worksheets and structured practice",
      "Regular progress updates for parents",
      "Students outside India are welcome to join online",
    ],
    faqs: [
      {
        question: "Which IB classes do you teach?",
        answer:
          "Mathematics for IB students in Classes 6 to 10. Classes are adapted to the requirements of your child's school and programme.",
      },
      {
        question: "Are the classes live?",
        answer:
          "Yes. Classes are live and interactive, not pre-recorded, with a digital whiteboard and screen sharing for worked examples.",
      },
      {
        question: "Can students outside India join?",
        answer:
          "Yes. Online students can join from anywhere in the world, and rates for students outside India are quoted in your local currency on request.",
      },
      {
        question: "Are there group classes or only 1-on-1?",
        answer:
          "Both are available: small-batch group classes with a maximum of 6 students, and 1-on-1 sessions for students who want more individual attention.",
      },
      {
        question: "Is there a free demo class?",
        answer:
          "Yes. You can attend a free demo class to see the teaching approach before deciding to enrol.",
      },
    ],
    related: [
      { label: "School Maths for Classes 6 to 10", to: "/school-maths" },
      { label: "Online ICSE Maths classes for Class 10", to: "/online-icse-maths-class-10" },
      { label: "Vedic Maths classes for kids", to: "/vedic-maths" },
    ],
    ctaHeading: "Ready to Strengthen Your Child's Maths?",
    ctaSupporting: "Book a free demo class to see how the classes work.",
  },
];

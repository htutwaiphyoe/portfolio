import type { StaticImageData } from "next/image";
import alin from "@/images/recommendations/alin.jpg";
import atikah from "@/images/recommendations/atikah.jpg";
import billy from "@/images/recommendations/billy.jpg";
import rani from "@/images/recommendations/rani.jpg";

type Recommendation = {
  name: string;
  role: string;
  photo: StaticImageData;
  /** Left out when it was sent in the same month as the one before. */
  date?: { iso: string; label: string };
  paragraphs: string[];
  /** A phrase from the paragraphs, shown with a highlighter. */
  highlight: string;
};

export const recommendationsUrl =
  "https://www.linkedin.com/in/htutwaiphyo/details/recommendations/";

export const recommendations: Recommendation[] = [
  {
    name: "Billy Halim",
    role: "Digital Marketer, Rezerv",
    photo: billy,
    date: { iso: "2024-09-27", label: "September 2024" },
    paragraphs: [
      "I am very happy working with Htut Wai. He is a fast-paced front-end engineer who is eager to understand our requirements. We communicated very well, which made our tasks complete smoothly. I highly recommend Htut Wai for front-end work.",
    ],
    highlight: "I highly recommend Htut Wai",
  },
  {
    name: "Atikah Effendi",
    role: "Senior Product Designer, Rezerv",
    photo: atikah,
    date: { iso: "2024-10-02", label: "October 2024" },
    paragraphs: [
      "I had the pleasure of working alongside Htut Wai in Rezerv for 3 years and collaborating with him has been easy and smooth sailing. We work well together and his work has been stellar. He deliver high quality work. Even though he was working remotely, we were able to communicate well whenever we collaborate together on a project. His attention to details and being able to bring good ideas to the table were invaluable to our team. I have no doubt that his technical and soft skills will definitely benefit those who work with him.",
    ],
    highlight: "his work has been stellar",
  },
  {
    name: "Rani Erika",
    role: "Customer Success Manager, Rezerv",
    photo: rani,
    paragraphs: [
      "I had the privilege to work with Htut Wai, an outstanding front-end developer, for two years. Htut Wai is incredibly talented, demonstrating not only remarkable technical skills but also a strong commitment to his work. He is a fast learner who quickly adapts to new challenges, and his active listening skills make collaboration seamless.",
      "Htut Wai consistently delivers high-quality results, and his dedication and hard work make him a true asset to our team. He is a treasure in our company, and I wholeheartedly recommend him to anyone looking for a skilled and dependable developer. He will undoubtedly bring immense value wherever he goes.",
    ],
    highlight: "a treasure in our company",
  },
  {
    name: "Alin Saenchaichana",
    role: "Product Designer, social.plus",
    photo: alin,
    date: { iso: "2026-02-14", label: "February 2026" },
    paragraphs: [
      "I had the pleasure of working with Jimmy while I was a Product Designer, and collaborating with him was an absolute joy. He brings deep expertise in design systems and accessibility, and it truly shows in the quality of his work.",
      "Jimmy is someone I could always trust to deliver pixel-perfect implementations. He has a sharp eye for detail and a strong understanding of how design translates into scalable, maintainable code. Beyond simply implementing designs, he consistently contributed thoughtful ideas and practical solutions that elevated the overall user experience.",
      "Our collaboration was always smooth, proactive, and grounded in mutual respect. He asks the right questions, challenges assumptions in a constructive way, and genuinely cares about building products the right way.",
      "Any team would be lucky to have Jimmy, not only for his technical skills, but also for the positive energy and professionalism he brings to every project.",
    ],
    highlight: "deep expertise in design systems and accessibility",
  },
];

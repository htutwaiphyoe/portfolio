import type { StaticImageData } from "next/image";
import rezervLogo from "@/images/work/rezerv.png";
import socialPlusLogo from "@/images/work/social-plus.png";

export type Company = {
  name: string;
  role: string;
  description: string;
  href: string;
  logo: StaticImageData;
  brandColor: string;
  /** Text colour that stays readable on the brand colour. */
  textColor: string;
};

export const currentCompany: Company = {
  name: "social.plus",
  role: "Senior Mobile Engineer",
  description: "Pre-built social and chat features",
  href: "https://www.social.plus/",
  logo: socialPlusLogo,
  brandColor: "#3b41ec",
  textColor: "#fff",
};

export const previousCompany: Company = {
  name: "Rezerv",
  role: "Senior Frontend Lead",
  description: "Service business management software",
  href: "https://www.rezerv.co/",
  logo: rezervLogo,
  brandColor: "#00c066",
  textColor: "#010101",
};

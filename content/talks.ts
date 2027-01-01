import gdgLogo from "@/images/talks/gdg.png";
import varCampLogo from "@/images/talks/varcamp.svg";

const varCamp = { logo: varCampLogo, color: "#dc1e4b" };
const gdg = { logo: gdgLogo, color: "#31a042" };

export const talks = [
  {
    title: "Becoming a Product Engineer in the Age of AI",
    event: "VarCamp, Nov 2026",
    host: varCamp,
    links: [
      { label: "Watch the video", href: "https://youtu.be/CykkHtZM9aE" },
      { label: "Slides", href: "https://claude.ai/artifact/RkeGq4XGEcmRh4we5CxfJw" },
    ],
  },
  {
    title: "Web Accessibility 102",
    event: "DevFest Yangon, Nov 2025",
    host: gdg,
    links: [
      {
        label: "Slides",
        href: "https://docs.google.com/presentation/d/17-f2YDJfwmP3GKqPMKQSRfgdzNrh_wvsG6PnQ-Tz8BA/preview",
      },
    ],
  },
  {
    title: "Web Accessibility 101",
    event: "VarCamp, Sep 2025",
    host: varCamp,
    links: [
      {
        label: "Slides",
        href: "https://www.canva.com/design/DAGw_lYS8wM/2CD0DLzwNcloNXrOLe4wQQ/view",
      },
    ],
  },
];

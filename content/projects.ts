import type { StaticImageData } from "next/image";
import dndWrapperLogo from "@/images/projects/dnd-wrapper-logo.png";
import hotelValhallaCover from "@/images/projects/hotel-valhalla-cover.jpg";
import hotelValhallaLogo from "@/images/projects/hotel-valhalla-logo.png";
import qrXCover from "@/images/projects/qr-x-cover.jpg";
import qrXLogo from "@/images/projects/qr-x-logo.png";

type Project = {
  name: string;
  description: string;
  href: string;
  logo: StaticImageData;
  /** Shown on hover. Without one, the drag and drop preview is shown. */
  cover?: StaticImageData;
};

export const projects: Project[] = [
  {
    name: "QR-X",
    description: "QR codes in your own style",
    href: "https://qr-x.devtrice.dev/",
    logo: qrXLogo,
    cover: qrXCover,
  },
  {
    name: "React Beautiful DnD Wrapper",
    description: "Drag and drop in one component",
    href: "https://www.npmjs.com/package/react-beautiful-dnd-wrapper",
    logo: dndWrapperLogo,
  },
  {
    name: "Hotel Valhalla",
    description: "Final-year project",
    href: "https://hotel-valhalla.vercel.app/",
    logo: hotelValhallaLogo,
    cover: hotelValhallaCover,
  },
];

import type { StaticImageData } from "next/image";
import android from "@/images/icons/skills/android.svg";
import apple from "@/images/icons/skills/apple.svg";
import aws from "@/images/icons/skills/aws.svg";
import git from "@/images/icons/skills/git.svg";
import go from "@/images/icons/skills/go.svg";
import javascript from "@/images/icons/skills/javascript.svg";
import mongodb from "@/images/icons/skills/mongodb.svg";
import nextjs from "@/images/icons/skills/nextjs.svg";
import nodejs from "@/images/icons/skills/nodejs.svg";
import react from "@/images/icons/skills/react.svg";
import reactNative from "@/images/icons/skills/react-native.svg";
import typescript from "@/images/icons/skills/typescript.svg";

type Skill = {
  name: string;
  icon: StaticImageData;
  color: string;
  /** How much of the tile the icon fills, so every icon looks the same size. */
  iconSize: string;
  /** How far the tile drifts away from the spotlight, in pixels. */
  depth: number;
};

export const skills: Skill[] = [
  { name: "Android", icon: android, color: "#3ddc84", iconSize: "54%", depth: 30 },
  { name: "iOS", icon: apple, color: "#fff", iconSize: "54%", depth: 22 },
  { name: "MongoDB", icon: mongodb, color: "#47a248", iconSize: "54%", depth: 24 },
  { name: "Git", icon: git, color: "#f05032", iconSize: "54%", depth: 28 },
  { name: "Go", icon: go, color: "#00add8", iconSize: "70%", depth: 24 },
  { name: "AWS", icon: aws, color: "#ff9900", iconSize: "60%", depth: 32 },
  { name: "React Native", icon: reactNative, color: "#61dafb", iconSize: "68%", depth: 20 },
  { name: "React", icon: react, color: "#61dafb", iconSize: "54%", depth: 34 },
  { name: "TypeScript", icon: typescript, color: "#3178c6", iconSize: "48%", depth: 22 },
  { name: "Next.js", icon: nextjs, color: "#fff", iconSize: "48%", depth: 18 },
  { name: "JavaScript", icon: javascript, color: "#f7df1e", iconSize: "48%", depth: 14 },
  { name: "Node.js", icon: nodejs, color: "#5fa04e", iconSize: "54%", depth: 26 },
];

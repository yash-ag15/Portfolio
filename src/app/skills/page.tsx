import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";

export const metadata: Metadata = { title: "Skills" };

/** /skills: the home page, opened at the Skills section. */
export default function Page() {
  return <HomePage section="skills" />;
}

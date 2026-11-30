import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";

export const metadata: Metadata = { title: "Achievements" };

/** /achievements: the home page, opened at the Achievements section. */
export default function Page() {
  return <HomePage section="achievements" />;
}

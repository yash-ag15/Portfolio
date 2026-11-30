import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";

export const metadata: Metadata = { title: "Experience" };

/** /experience: the home page, opened at the Experience section. */
export default function Page() {
  return <HomePage section="experience" />;
}

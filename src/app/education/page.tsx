import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";

export const metadata: Metadata = { title: "Education" };

/** /education: the home page, opened at the Education section. */
export default function Page() {
  return <HomePage section="education" />;
}

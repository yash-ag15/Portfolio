import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";

export const metadata: Metadata = { title: "About" };

/** /about: the home page, opened at the About section. */
export default function Page() {
  return <HomePage section="about" />;
}

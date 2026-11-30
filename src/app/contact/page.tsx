import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";

export const metadata: Metadata = { title: "Contact" };

/** /contact: the home page, opened at the Contact section. */
export default function Page() {
  return <HomePage section="contact" />;
}

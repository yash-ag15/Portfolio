import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";

export const metadata: Metadata = { title: "Terminal" };

/** /terminal: the home page, opened at the Terminal section. */
export default function Page() {
  return <HomePage section="terminal" />;
}

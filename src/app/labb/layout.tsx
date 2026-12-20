import type { Metadata } from "next";

// Labbsidorna är interna testsidor: håll dem utanför sökmotorerna.
export const metadata: Metadata = {
  title: "Labb",
  robots: { index: false, follow: false },
};

export default function LabbLayout({ children }: { children: React.ReactNode }) {
  return children;
}

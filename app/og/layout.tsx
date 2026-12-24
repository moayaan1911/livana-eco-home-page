import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Open Graph Preview",
  robots: { index: false, follow: false },
  alternates: { canonical: "/og" },
};

export default function OgLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

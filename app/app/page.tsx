import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AppHero from "@/components/AppHero";
import Problem from "@/components/Problem";
import Screenshots from "@/components/Screenshots";
import TenantsSection from "@/components/TenantsSection";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "The Livana Eco App",
  description:
    "Verified listings, compatible roommates and broker connections in one mobile app. Watch the walkthrough, see the screenshots and download Livana Eco on iOS and Android.",
  path: "/app",
});

export default function AppPage() {
  return (
    <main className="relative">
      <Navbar />
      <AppHero />
      <Problem />
      <Screenshots />
      <TenantsSection />
      <Testimonials />
      <Footer />
    </main>
  );
}

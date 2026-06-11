import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Screenshots from "@/components/Screenshots";
import TenantsSection from "@/components/TenantsSection";
import BrokersSection from "@/components/BrokersSection";
import Footer from "@/components/Footer";

import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Problem />
      <Screenshots />
      <Testimonials />
      <TenantsSection />
      <BrokersSection />
      <Footer />
    </main>
  );
}

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import Services from "@/components/Services";
import WhyPartner from "@/components/WhyPartner";
import BrokersSection from "@/components/BrokersSection";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Clients />
      <Services />
      <WhyPartner />
      <BrokersSection />
      <Testimonials />
      <ContactCTA />
      <Footer />
    </main>
  );
}

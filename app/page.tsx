import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import ImpactSection from "@/components/ImpactSection";
import MaterialsSection from "@/components/MaterialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import FloatingLeaves from "@/components/FloatingLeaves";
import WhatsAppFAB from "@/components/WhatsAppFAB";

export default function Home() {
  return (
    <main className="bg-[#052e16] min-h-screen">
      <FloatingLeaves />
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <ImpactSection />
      <MaterialsSection />
      <CTASection />
      <Footer />
      <WhatsAppFAB />
    </main>
  );
}

import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { SolutionSection } from "@/components/landing/SolutionSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { ForWhomSection } from "@/components/landing/ForWhomSection";
import { FAQSection } from "@/components/landing/FAQSection";
import { CTASection } from "@/components/landing/CTASection";
import { Footer } from "@/components/landing/Footer";
import { EarlyAccessModal } from "@/components/landing/EarlyAccessModal";
import { ModalProvider } from "@/components/providers/ModalProvider";

export default function Home() {
  return (
    <ModalProvider>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <HowItWorks />
        <ForWhomSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
      <EarlyAccessModal />
    </ModalProvider>
  );
}

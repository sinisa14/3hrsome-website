import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import OffshoreSwitch from "@/components/OffshoreSwitch";
import HowItWorks from "@/components/HowItWorks";
import Proof from "@/components/Proof";
import Pricing from "@/components/Pricing";
import Founder from "@/components/Founder";
import FAQ from "@/components/FAQ";
import Roles from "@/components/Roles";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Navbar />
      <Hero />
      <Problem />
      <OffshoreSwitch />
      <HowItWorks />
      <Proof />
      <Pricing />
      <Founder />
      <Roles />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  );
}

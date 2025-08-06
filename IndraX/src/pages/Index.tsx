import { Navbar } from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Dashboard from "@/components/Dashboard";
import ThreatEducation from "@/components/ThreatEducation";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />
      <Dashboard />
      <ThreatEducation />
      <Footer />
    </div>
  );
};

export default Index;

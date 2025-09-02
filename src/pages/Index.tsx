import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import CodeShowcase from "@/components/CodeShowcase";
import FrameworkShowcase from "@/components/FrameworkShowcase";
import Analytics from "@/components/Analytics";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <CodeShowcase />
        <FrameworkShowcase />
        <Analytics />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

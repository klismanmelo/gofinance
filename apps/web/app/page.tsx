import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import Footer from "@/components/landing/Footer";


const Index = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main className="flex-1">
        {/* Hero section with headline, description, and CTAs */}
        <HeroSection />

        {/* Features section with benefit cards */}
        <FeaturesSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
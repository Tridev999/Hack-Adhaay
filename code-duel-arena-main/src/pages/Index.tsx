import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import Leaderboard from "@/components/Leaderboard";
import CallToAction from "@/components/CallToAction";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <HowItWorks />
      <Features />
      <Leaderboard />
      <CallToAction />
      
      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>© 2025 CodeWars 1v1. Transform your coding practice into competitive glory.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

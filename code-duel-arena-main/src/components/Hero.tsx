import { Button } from "@/components/ui/button";
import { Swords, Trophy, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroBattle from "@/assets/hero-battle.jpg";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBattle}
          alt="Code Battle Arena"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Animated Grid Background */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary))_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-battle border border-primary/20">
            <Swords className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Competitive Coding Platform</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
              CodeWars
            </span>
            <br />
            <span className="text-foreground">Battle. Code. Conquer.</span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Transform coding practice into intense 1v1 battles. Challenge friends, climb rankings, 
            and prove your skills on LeetCode, HackerRank, and more.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              variant="hero" 
              size="lg" 
              className="w-full sm:w-auto"
              onClick={() => navigate("/battle")}
            >
              Start Your First Battle
            </Button>
            
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 max-w-3xl mx-auto">
            <div className="p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300">
              <div className="flex items-center justify-center mb-3">
                <Swords className="w-8 h-8 text-primary" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">1v1 Duels</div>
              <div className="text-muted-foreground">Real-time battles</div>
            </div>
            <div className="p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border hover:border-accent/50 transition-all duration-300">
              <div className="flex items-center justify-center mb-3">
                <Trophy className="w-8 h-8 text-accent" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">Ranking</div>
              <div className="text-muted-foreground">Competitive system</div>
            </div>
            <div className="p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300">
              <div className="flex items-center justify-center mb-3">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">Track Rivals</div>
              <div className="text-muted-foreground">Build your legacy</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;

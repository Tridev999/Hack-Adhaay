import { Card } from "@/components/ui/card";
import { Trophy, Users, Target, TrendingUp, Shield, Calendar } from "lucide-react";

const features = [
  {
    icon: Trophy,
    title: "ELO Rating System",
    description: "Just like chess, earn and lose points based on your performance. Climb the ranks with every victory.",
    gradient: "from-primary to-primary/80",
  },
  {
    icon: Users,
    title: "Rivalry System",
    description: "Mark rivals and track head-to-head stats. See how you stack up against your toughest opponents.",
    gradient: "from-accent to-accent/80",
  },
  {
    icon: Target,
    title: "Smart Scoring",
    description: "Win based on solve time, submissions, execution speed, and test cases passed. Speed and accuracy matter.",
    gradient: "from-primary to-primary/80",
  },
  {
    icon: TrendingUp,
    title: "Detailed Profiles",
    description: "Track your wins, losses, streaks, most fought opponents, and progression over seasons.",
    gradient: "from-accent to-accent/80",
  },
  {
    icon: Shield,
    title: "Fair Play Rules",
    description: "Fight cooldowns prevent spam. Challenge the same opponent only a limited number of times per season.",
    gradient: "from-primary to-primary/80",
  },
  {
    icon: Calendar,
    title: "Monthly Seasons",
    description: "Rankings reset every 30 days. Fresh starts, new opportunities, and constant competition.",
    gradient: "from-accent to-accent/80",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built for <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Competition</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to turn coding practice into a thrilling competitive sport
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="relative p-8 bg-card/50 backdrop-blur-sm border-border hover:border-primary/30 transition-all duration-300 group overflow-hidden"
              >
                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-battle opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="relative z-10">
                  <div className={`mb-6 inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.gradient} shadow-card`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;

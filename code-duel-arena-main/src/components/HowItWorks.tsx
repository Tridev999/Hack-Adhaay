import { Card } from "@/components/ui/card";
import { Target, Timer, Code2, Award } from "lucide-react";

const steps = [
  {
    icon: Target,
    title: "Choose Your Challenge",
    description: "Select a platform (LeetCode, HackerRank, etc.), pick difficulty, and send the challenge link to your opponent.",
    color: "primary",
  },
  {
    icon: Timer,
    title: "Battle Begins",
    description: "Both players receive the same problem. Timer starts the moment you both accept. Race against time and each other.",
    color: "accent",
  },
  {
    icon: Code2,
    title: "Code & Submit",
    description: "Solve the problem on the platform. Your time, submissions, test cases, and execution speed all matter.",
    color: "primary",
  },
  {
    icon: Award,
    title: "Winner Takes Glory",
    description: "Scoring formula evaluates performance. Winner gains rating points, loser drops. Every battle shapes your legacy.",
    color: "accent",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background -z-10" />
      
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to transform your coding practice into an epic competitive experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card
                key={index}
                className="relative p-6 bg-card/80 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:shadow-card group"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xl font-bold shadow-glow-primary">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className={`mb-4 mt-4 inline-flex p-3 rounded-lg ${
                  step.color === 'primary' 
                    ? 'bg-primary/10 text-primary group-hover:shadow-glow-primary' 
                    : 'bg-accent/10 text-accent group-hover:shadow-glow-accent'
                } transition-all duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-2 text-foreground">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

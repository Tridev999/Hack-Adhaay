import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";

const mockLeaders = [
  { rank: 1, name: "Alex Chen", rating: 2847, wins: 156, losses: 42, badge: "Champion" },
  { rank: 2, name: "Priya Sharma", rating: 2756, wins: 143, losses: 51, badge: "Master" },
  { rank: 3, name: "Marcus Johnson", rating: 2698, wins: 128, losses: 55, badge: "Master" },
  { rank: 4, name: "Sofia Rodriguez", rating: 2621, wins: 119, losses: 63, badge: "Expert" },
  { rank: 5, name: "Yuki Tanaka", rating: 2584, wins: 111, losses: 68, badge: "Expert" },
];

const Leaderboard = () => {
  return (
    <section id="leaderboard" className="py-24 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background -z-10" />
      
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Global <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Leaderboard</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Compete for the top spot. Rankings reset every season.
          </p>
        </div>

        <Card className="bg-card/80 backdrop-blur-sm border-border overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border p-4">
            <div className="grid grid-cols-12 gap-4 text-sm font-semibold text-muted-foreground">
              <div className="col-span-1">Rank</div>
              <div className="col-span-5">Player</div>
              <div className="col-span-2 text-center">Rating</div>
              <div className="col-span-4 text-center">W/L</div>
            </div>
          </div>

          {/* Leaders */}
          <div className="divide-y divide-border">
            {mockLeaders.map((leader) => {
              const getRankIcon = (rank: number) => {
                if (rank === 1) return <Trophy className="w-5 h-5 text-accent" />;
                if (rank === 2) return <Medal className="w-5 h-5 text-primary" />;
                if (rank === 3) return <Award className="w-5 h-5 text-muted-foreground" />;
                return <span className="text-muted-foreground font-semibold">{rank}</span>;
              };

              const getRankBg = (rank: number) => {
                if (rank === 1) return "bg-gradient-to-r from-accent/20 to-accent/5";
                if (rank === 2) return "bg-gradient-to-r from-primary/20 to-primary/5";
                if (rank === 3) return "bg-secondary/50";
                return "hover:bg-secondary/30";
              };

              return (
                <div
                  key={leader.rank}
                  className={`grid grid-cols-12 gap-4 p-4 items-center transition-all duration-300 ${getRankBg(leader.rank)}`}
                >
                  <div className="col-span-1 flex items-center justify-center">
                    {getRankIcon(leader.rank)}
                  </div>
                  <div className="col-span-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold shadow-glow-primary">
                        {leader.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{leader.name}</div>
                        <Badge variant="secondary" className="text-xs mt-1">
                          {leader.badge}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 text-center">
                    <div className="text-xl font-bold text-primary">{leader.rating}</div>
                  </div>
                  <div className="col-span-4 text-center">
                    <div className="text-sm">
                      <span className="text-primary font-semibold">{leader.wins}W</span>
                      <span className="text-muted-foreground mx-1">/</span>
                      <span className="text-destructive font-semibold">{leader.losses}L</span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {((leader.wins / (leader.wins + leader.losses)) * 100).toFixed(0)}% WR
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Additional Info */}
        <div className="mt-8 text-center text-muted-foreground text-sm">
          <p>Season 1 ends in 12 days • Top 100 earn special badges</p>
        </div>
      </div>
    </section>
  );
};

export default Leaderboard;

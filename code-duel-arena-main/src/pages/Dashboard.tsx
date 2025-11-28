import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import { Trophy, Swords, Target, TrendingUp, RefreshCw, Loader2 } from "lucide-react";
import { fetchAllPlatformStats } from "@/lib/platformApis";

interface Profile {
  username: string;
  current_rating: number;
  total_battles: number;
  wins: number;
  losses: number;
  current_streak: number;
  best_streak: number;
  leetcode_username: string | null;
  leetcode_problems_solved: number;
  leetcode_rating: number;
  gfg_username: string | null;
  gfg_problems_solved: number;
  gfg_rating: number;
  codechef_username: string | null;
  codechef_problems_solved: number;
  codechef_rating: number;
  codechef_global_rank: number | null;
  codechef_country_rank: number | null;
}

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [fetchingStats, setFetchingStats] = useState(false);

  const [leetcodeUsername, setLeetcodeUsername] = useState("");
  const [gfgUsername, setGfgUsername] = useState("");
  const [codechefUsername, setCodechefUsername] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user?.id)
        .single();

      if (error) throw error;

      setProfile(data);
      setLeetcodeUsername(data.leetcode_username || "");
      setGfgUsername(data.gfg_username || "");
      setCodechefUsername(data.codechef_username || "");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchPlatformStats = async (usernames?: {
    leetcode?: string | null;
    gfg?: string | null;
    codechef?: string | null;
  }) => {
    if (!profile && !usernames) return;

    setFetchingStats(true);
    try {
      const stats = await fetchAllPlatformStats(
        usernames?.leetcode ?? profile?.leetcode_username ?? null,
        usernames?.gfg ?? profile?.gfg_username ?? null,
        usernames?.codechef ?? profile?.codechef_username ?? null
      );

      const updateData: any = {};

      if (stats.leetcode) {
        updateData.leetcode_problems_solved = stats.leetcode.problemsSolved;
        updateData.leetcode_rating = stats.leetcode.rating;
      }

      if (stats.gfg) {
        updateData.gfg_problems_solved = stats.gfg.problemsSolved;
        updateData.gfg_rating = stats.gfg.rating;
      }

      if (stats.codechef) {
        updateData.codechef_problems_solved = stats.codechef.problemsSolved;
        updateData.codechef_rating = stats.codechef.rating;
        updateData.codechef_global_rank = stats.codechef.globalRank || 0;
        updateData.codechef_country_rank = stats.codechef.countryRank || 0;
      }

      if (Object.keys(updateData).length > 0) {
        const { error } = await supabase
          .from("profiles")
          .update(updateData)
          .eq("user_id", user?.id);

        if (error) throw error;

        toast({
          title: "Success",
          description: "Platform statistics updated successfully!",
        });

        fetchProfile();
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to fetch platform statistics",
        variant: "destructive",
      });
    } finally {
      setFetchingStats(false);
    }
  };

  const handleUpdatePlatforms = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // First, update the usernames
      const { error } = await supabase
        .from("profiles")
        .update({
          leetcode_username: leetcodeUsername || null,
          gfg_username: gfgUsername || null,
          codechef_username: codechefUsername || null,
        })
        .eq("user_id", user?.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Platform usernames updated successfully! Fetching statistics...",
      });

      setEditing(false);
      
      // Fetch and update stats for the new usernames before refreshing profile
      if (leetcodeUsername || gfgUsername || codechefUsername) {
        await fetchPlatformStats({
          leetcode: leetcodeUsername || null,
          gfg: gfgUsername || null,
          codechef: codechefUsername || null,
        });
      }
      
      // Refresh profile to show updated data
      await fetchProfile();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-primary text-xl">Loading...</div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
            Welcome back, {profile.username}!
          </h1>
          <p className="text-muted-foreground">Track your progress and manage your coding platforms</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-border shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rating</CardTitle>
              <Trophy className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{profile.current_rating}</div>
              <p className="text-xs text-muted-foreground">Rating</p>
            </CardContent>
          </Card>

          <Card className="border-border shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Battles</CardTitle>
              <Swords className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{profile.total_battles}</div>
              <p className="text-xs text-muted-foreground">
                {profile.wins}W / {profile.losses}L
              </p>
            </CardContent>
          </Card>

          <Card className="border-border shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
              <Target className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {profile.total_battles > 0
                  ? Math.round((profile.wins / profile.total_battles) * 100)
                  : 0}
                %
              </div>
              <p className="text-xs text-muted-foreground">Success rate</p>
            </CardContent>
          </Card>

          <Card className="border-border shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Streak</CardTitle>
              <TrendingUp className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{profile.current_streak}</div>
              <p className="text-xs text-muted-foreground">Best: {profile.best_streak}</p>
            </CardContent>
          </Card>
        </div>

        {/* Platform Statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="border-border shadow-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <img src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png" alt="LeetCode" className="h-6 w-6 invert" />
                LeetCode Stats
              </CardTitle>
              {profile.leetcode_username && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={fetchPlatformStats}
                  disabled={fetchingStats}
                  className="h-8 w-8"
                >
                  <RefreshCw className={`h-4 w-4 ${fetchingStats ? "animate-spin" : ""}`} />
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {profile.leetcode_username ? (
                <div className="space-y-2">
                  <p className="text-muted-foreground">@{profile.leetcode_username}</p>
                  <div className="flex justify-between">
                    <span>Problems Solved:</span>
                    <span className="font-bold text-primary">
                      {fetchingStats ? (
                        <Loader2 className="h-4 w-4 animate-spin inline" />
                      ) : (
                        profile.leetcode_problems_solved
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rating/Rank:</span>
                    <span className="font-bold text-accent">
                      {fetchingStats ? (
                        <Loader2 className="h-4 w-4 animate-spin inline" />
                      ) : (
                        profile.leetcode_rating || "N/A"
                      )}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground">No LeetCode profile connected</p>
              )}
            </CardContent>
          </Card>

          <Card className="border-border shadow-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>GeeksforGeeks Stats</CardTitle>
              {profile.gfg_username && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={fetchPlatformStats}
                  disabled={fetchingStats}
                  className="h-8 w-8"
                >
                  <RefreshCw className={`h-4 w-4 ${fetchingStats ? "animate-spin" : ""}`} />
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {profile.gfg_username ? (
                <div className="space-y-2">
                  <p className="text-muted-foreground">@{profile.gfg_username}</p>
                  <div className="flex justify-between">
                    <span>Problems Solved:</span>
                    <span className="font-bold text-primary">
                      {fetchingStats ? (
                        <Loader2 className="h-4 w-4 animate-spin inline" />
                      ) : (
                        profile.gfg_problems_solved
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rating:</span>
                    <span className="font-bold text-accent">
                      {fetchingStats ? (
                        <Loader2 className="h-4 w-4 animate-spin inline" />
                      ) : (
                        profile.gfg_rating || "N/A"
                      )}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground">No GFG profile connected</p>
              )}
            </CardContent>
          </Card>

          <Card className="border-border shadow-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>CodeChef Stats</CardTitle>
              {profile.codechef_username && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={fetchPlatformStats}
                  disabled={fetchingStats}
                  className="h-8 w-8"
                >
                  <RefreshCw className={`h-4 w-4 ${fetchingStats ? "animate-spin" : ""}`} />
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {profile.codechef_username ? (
                <div className="space-y-2">
                  <p className="text-muted-foreground">@{profile.codechef_username}</p>
                  <div className="flex justify-between">
                    <span>Problems Solved:</span>
                    <span className="font-bold text-primary">
                      {fetchingStats ? (
                        <Loader2 className="h-4 w-4 animate-spin inline" />
                      ) : (
                        profile.codechef_problems_solved
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rating:</span>
                    <span className="font-bold text-accent">
                      {fetchingStats ? (
                        <Loader2 className="h-4 w-4 animate-spin inline" />
                      ) : (
                        profile.codechef_rating || "N/A"
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Global Rank:</span>
                    <span className="font-bold text-primary">
                      {fetchingStats ? (
                        <Loader2 className="h-4 w-4 animate-spin inline" />
                      ) : (
                        profile.codechef_global_rank > 0 ? `#${profile.codechef_global_rank.toLocaleString()}` : "N/A"
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Country Rank:</span>
                    <span className="font-bold text-accent">
                      {fetchingStats ? (
                        <Loader2 className="h-4 w-4 animate-spin inline" />
                      ) : (
                        profile.codechef_country_rank > 0 ? `#${profile.codechef_country_rank.toLocaleString()}` : "N/A"
                      )}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground">No CodeChef profile connected</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Edit Platform Usernames */}
        <Card className="border-border shadow-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Connect Your Coding Platforms</CardTitle>
            {!editing && (profile.leetcode_username || profile.gfg_username || profile.codechef_username) && (
              <Button
                variant="outline"
                size="sm"
                onClick={fetchPlatformStats}
                disabled={fetchingStats}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${fetchingStats ? "animate-spin" : ""}`} />
                Refresh All Stats
              </Button>
            )}
          </CardHeader>
          <CardContent>
            {!editing ? (
              <div className="space-y-4">
                <Button onClick={() => setEditing(true)} variant="outline">
                  Edit Platform Usernames
                </Button>
                <p className="text-sm text-muted-foreground">
                  After saving your usernames, statistics will be automatically fetched from each platform.
                </p>
              </div>
            ) : (
              <form onSubmit={handleUpdatePlatforms} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="leetcode">LeetCode Username</Label>
                  <Input
                    id="leetcode"
                    value={leetcodeUsername}
                    onChange={(e) => setLeetcodeUsername(e.target.value)}
                    placeholder="your_leetcode_username"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gfg">GeeksforGeeks Username</Label>
                  <Input
                    id="gfg"
                    value={gfgUsername}
                    onChange={(e) => setGfgUsername(e.target.value)}
                    placeholder="your_gfg_username"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="codechef">CodeChef Username</Label>
                  <Input
                    id="codechef"
                    value={codechefUsername}
                    onChange={(e) => setCodechefUsername(e.target.value)}
                    placeholder="your_codechef_username"
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" disabled={loading} className="bg-gradient-primary">
                    {loading ? "Saving..." : "Save Changes"}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setEditing(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
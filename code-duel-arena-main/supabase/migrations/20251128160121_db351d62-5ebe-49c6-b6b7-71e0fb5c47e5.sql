-- Create profiles table with platform statistics
CREATE TABLE public.profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  current_rating INTEGER DEFAULT 1200,
  total_battles INTEGER DEFAULT 0,
  wins INTEGER DEFAULT 0,
  losses INTEGER DEFAULT 0,
  current_streak INTEGER DEFAULT 0,
  best_streak INTEGER DEFAULT 0,
  leetcode_username TEXT,
  leetcode_problems_solved INTEGER DEFAULT 0,
  leetcode_rating INTEGER DEFAULT 0,
  gfg_username TEXT,
  gfg_problems_solved INTEGER DEFAULT 0,
  gfg_rating INTEGER DEFAULT 0,
  codechef_username TEXT,
  codechef_problems_solved INTEGER DEFAULT 0,
  codechef_rating INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create seasons table
CREATE TABLE public.seasons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  is_active BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create battles table
CREATE TABLE public.battles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  season_id UUID REFERENCES public.seasons(id) ON DELETE CASCADE,
  user1_id UUID REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  user2_id UUID REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  problem_url TEXT NOT NULL,
  problem_difficulty TEXT NOT NULL,
  platform TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  winner_id UUID REFERENCES public.profiles(user_id),
  user1_score INTEGER DEFAULT 0,
  user2_score INTEGER DEFAULT 0,
  user1_submission_url TEXT,
  user2_submission_url TEXT,
  user1_solve_time INTEGER,
  user2_solve_time INTEGER,
  user1_wrong_attempts INTEGER DEFAULT 0,
  user2_wrong_attempts INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create rivalries table
CREATE TABLE public.rivalries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  rival_id UUID REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  battles_count INTEGER DEFAULT 0,
  user_wins INTEGER DEFAULT 0,
  rival_wins INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, rival_id)
);

-- Create battle_cooldowns table
CREATE TABLE public.battle_cooldowns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user1_id UUID REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  user2_id UUID REFERENCES public.profiles(user_id) ON DELETE CASCADE,
  last_battle_at TIMESTAMPTZ DEFAULT NOW(),
  battles_this_month INTEGER DEFAULT 1,
  UNIQUE(user1_id, user2_id)
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seasons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.battles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rivalries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.battle_cooldowns ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Profiles are viewable by everyone"
ON public.profiles FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Seasons policies
CREATE POLICY "Seasons are viewable by everyone"
ON public.seasons FOR SELECT
TO authenticated
USING (true);

-- Battles policies
CREATE POLICY "Battles are viewable by participants"
ON public.battles FOR SELECT
TO authenticated
USING (auth.uid() = user1_id OR auth.uid() = user2_id);

CREATE POLICY "Users can create battles"
ON public.battles FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user1_id);

CREATE POLICY "Participants can update battles"
ON public.battles FOR UPDATE
TO authenticated
USING (auth.uid() = user1_id OR auth.uid() = user2_id);

-- Rivalries policies
CREATE POLICY "Users can view their own rivalries"
ON public.rivalries FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own rivalries"
ON public.rivalries FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Battle cooldowns policies
CREATE POLICY "Users can view their battle cooldowns"
ON public.battle_cooldowns FOR SELECT
TO authenticated
USING (auth.uid() = user1_id OR auth.uid() = user2_id);

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, username, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', SPLIT_PART(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$;

-- Trigger to create profile on user signup
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_battles_updated_at
BEFORE UPDATE ON public.battles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create initial season
INSERT INTO public.seasons (name, start_date, end_date, is_active)
VALUES ('Season 1', CURRENT_DATE, CURRENT_DATE + INTERVAL '30 days', true);

-- Create indexes for better performance
CREATE INDEX idx_profiles_rating ON public.profiles(current_rating DESC);
CREATE INDEX idx_battles_season ON public.battles(season_id);
CREATE INDEX idx_battles_users ON public.battles(user1_id, user2_id);
CREATE INDEX idx_rivalries_user ON public.rivalries(user_id);
CREATE INDEX idx_battle_cooldowns_users ON public.battle_cooldowns(user1_id, user2_id);
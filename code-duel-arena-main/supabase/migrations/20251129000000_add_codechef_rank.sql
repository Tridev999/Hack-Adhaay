-- Add CodeChef rank fields to profiles table
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS codechef_global_rank INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS codechef_country_rank INTEGER DEFAULT 0;


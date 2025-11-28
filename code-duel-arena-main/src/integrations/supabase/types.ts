export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      battle_cooldowns: {
        Row: {
          battles_this_month: number | null
          id: string
          last_battle_at: string | null
          user1_id: string | null
          user2_id: string | null
        }
        Insert: {
          battles_this_month?: number | null
          id?: string
          last_battle_at?: string | null
          user1_id?: string | null
          user2_id?: string | null
        }
        Update: {
          battles_this_month?: number | null
          id?: string
          last_battle_at?: string | null
          user1_id?: string | null
          user2_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "battle_cooldowns_user1_id_fkey"
            columns: ["user1_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "battle_cooldowns_user2_id_fkey"
            columns: ["user2_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      battles: {
        Row: {
          created_at: string | null
          id: string
          platform: string
          problem_difficulty: string
          problem_url: string
          season_id: string | null
          status: string | null
          updated_at: string | null
          user1_id: string | null
          user1_score: number | null
          user1_solve_time: number | null
          user1_submission_url: string | null
          user1_wrong_attempts: number | null
          user2_id: string | null
          user2_score: number | null
          user2_solve_time: number | null
          user2_submission_url: string | null
          user2_wrong_attempts: number | null
          winner_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          platform: string
          problem_difficulty: string
          problem_url: string
          season_id?: string | null
          status?: string | null
          updated_at?: string | null
          user1_id?: string | null
          user1_score?: number | null
          user1_solve_time?: number | null
          user1_submission_url?: string | null
          user1_wrong_attempts?: number | null
          user2_id?: string | null
          user2_score?: number | null
          user2_solve_time?: number | null
          user2_submission_url?: string | null
          user2_wrong_attempts?: number | null
          winner_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          platform?: string
          problem_difficulty?: string
          problem_url?: string
          season_id?: string | null
          status?: string | null
          updated_at?: string | null
          user1_id?: string | null
          user1_score?: number | null
          user1_solve_time?: number | null
          user1_submission_url?: string | null
          user1_wrong_attempts?: number | null
          user2_id?: string | null
          user2_score?: number | null
          user2_solve_time?: number | null
          user2_submission_url?: string | null
          user2_wrong_attempts?: number | null
          winner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "battles_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "battles_user1_id_fkey"
            columns: ["user1_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "battles_user2_id_fkey"
            columns: ["user2_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "battles_winner_id_fkey"
            columns: ["winner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          best_streak: number | null
          codechef_country_rank: number | null
          codechef_global_rank: number | null
          codechef_problems_solved: number | null
          codechef_rating: number | null
          codechef_username: string | null
          created_at: string | null
          current_rating: number | null
          current_streak: number | null
          gfg_problems_solved: number | null
          gfg_rating: number | null
          gfg_username: string | null
          leetcode_problems_solved: number | null
          leetcode_rating: number | null
          leetcode_username: string | null
          losses: number | null
          total_battles: number | null
          updated_at: string | null
          user_id: string
          username: string
          wins: number | null
        }
        Insert: {
          avatar_url?: string | null
          best_streak?: number | null
          codechef_country_rank?: number | null
          codechef_global_rank?: number | null
          codechef_problems_solved?: number | null
          codechef_rating?: number | null
          codechef_username?: string | null
          created_at?: string | null
          current_rating?: number | null
          current_streak?: number | null
          gfg_problems_solved?: number | null
          gfg_rating?: number | null
          gfg_username?: string | null
          leetcode_problems_solved?: number | null
          leetcode_rating?: number | null
          leetcode_username?: string | null
          losses?: number | null
          total_battles?: number | null
          updated_at?: string | null
          user_id: string
          username: string
          wins?: number | null
        }
        Update: {
          avatar_url?: string | null
          best_streak?: number | null
          codechef_country_rank?: number | null
          codechef_global_rank?: number | null
          codechef_problems_solved?: number | null
          codechef_rating?: number | null
          codechef_username?: string | null
          created_at?: string | null
          current_rating?: number | null
          current_streak?: number | null
          gfg_problems_solved?: number | null
          gfg_rating?: number | null
          gfg_username?: string | null
          leetcode_problems_solved?: number | null
          leetcode_rating?: number | null
          leetcode_username?: string | null
          losses?: number | null
          total_battles?: number | null
          updated_at?: string | null
          user_id?: string
          username?: string
          wins?: number | null
        }
        Relationships: []
      }
      rivalries: {
        Row: {
          battles_count: number | null
          created_at: string | null
          id: string
          rival_id: string | null
          rival_wins: number | null
          user_id: string | null
          user_wins: number | null
        }
        Insert: {
          battles_count?: number | null
          created_at?: string | null
          id?: string
          rival_id?: string | null
          rival_wins?: number | null
          user_id?: string | null
          user_wins?: number | null
        }
        Update: {
          battles_count?: number | null
          created_at?: string | null
          id?: string
          rival_id?: string | null
          rival_wins?: number | null
          user_id?: string | null
          user_wins?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "rivalries_rival_id_fkey"
            columns: ["rival_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "rivalries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      seasons: {
        Row: {
          created_at: string | null
          end_date: string
          id: string
          is_active: boolean | null
          name: string
          start_date: string
        }
        Insert: {
          created_at?: string | null
          end_date: string
          id?: string
          is_active?: boolean | null
          name: string
          start_date: string
        }
        Update: {
          created_at?: string | null
          end_date?: string
          id?: string
          is_active?: boolean | null
          name?: string
          start_date?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

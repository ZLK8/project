import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Match = {
  id: string;
  home_team: string;
  away_team: string;
  match_date: string;
  competition: string;
  asian_handicap: string | null;
  over_under: string | null;
  predicted_score: string | null;
  home_form: string | null;
  away_form: string | null;
  head_to_head: string | null;
  analysis: string | null;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
};

export type PerformanceRecord = {
  id: string;
  record_date: string;
  wins: number;
  losses: number;
  win_rate: number;
  profit_rate: number;
  created_at: string;
};

export type Testimonial = {
  id: string;
  user_name: string;
  comment: string;
  rating: number;
  is_active: boolean;
  created_at: string;
};

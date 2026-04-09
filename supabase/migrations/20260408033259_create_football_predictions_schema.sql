/*
  # Football Predictions Database Schema

  1. New Tables
    - `matches`
      - `id` (uuid, primary key)
      - `home_team` (text, team name)
      - `away_team` (text, team name)
      - `match_date` (timestamptz, match datetime)
      - `competition` (text, e.g., World Cup, Premier League)
      - `asian_handicap` (text, e.g., "Brazil -0.5")
      - `over_under` (text, e.g., "Over 2.5")
      - `predicted_score` (text, e.g., "2-1")
      - `home_form` (text, recent form description)
      - `away_form` (text, recent form description)
      - `head_to_head` (text, historical matchup info)
      - `analysis` (text, expert analysis)
      - `is_featured` (boolean, show on homepage)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `performance_records`
      - `id` (uuid, primary key)
      - `record_date` (date, date of record)
      - `wins` (integer, number of winning predictions)
      - `losses` (integer, number of losing predictions)
      - `win_rate` (numeric, percentage)
      - `profit_rate` (numeric, percentage)
      - `created_at` (timestamptz)
    
    - `testimonials`
      - `id` (uuid, primary key)
      - `user_name` (text, reviewer name)
      - `comment` (text, testimonial content)
      - `rating` (integer, 1-5 stars)
      - `is_active` (boolean, show on site)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (since this is a public website)
    - Admin users would need separate authentication for writes
*/

CREATE TABLE IF NOT EXISTS matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  home_team text NOT NULL,
  away_team text NOT NULL,
  match_date timestamptz NOT NULL,
  competition text NOT NULL DEFAULT 'World Cup',
  asian_handicap text,
  over_under text,
  predicted_score text,
  home_form text,
  away_form text,
  head_to_head text,
  analysis text,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS performance_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  record_date date NOT NULL UNIQUE,
  wins integer DEFAULT 0,
  losses integer DEFAULT 0,
  win_rate numeric DEFAULT 0,
  profit_rate numeric DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_name text NOT NULL,
  comment text NOT NULL,
  rating integer DEFAULT 5,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE performance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view matches"
  ON matches
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can view performance records"
  ON performance_records
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can view active testimonials"
  ON testimonials
  FOR SELECT
  TO anon
  USING (is_active = true);

CREATE INDEX IF NOT EXISTS idx_matches_date ON matches(match_date);
CREATE INDEX IF NOT EXISTS idx_matches_featured ON matches(is_featured);
CREATE INDEX IF NOT EXISTS idx_performance_date ON performance_records(record_date DESC);
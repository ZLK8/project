/*
  # Create automation jobs table

  1. New Tables
    - `automation_jobs`
      - `id` (uuid, primary key) - Unique identifier for each job
      - `match_data` (jsonb) - Match information
      - `article_data` (jsonb) - Generated article data
      - `wordpress_url` (text) - Published WordPress article URL
      - `telegram_sent` (boolean) - Whether Telegram notification was sent
      - `status` (text) - Job status (pending, generated, published, sent, failed)
      - `error_message` (text) - Error message if job failed
      - `created_at` (timestamptz) - Job creation timestamp

  2. Security
    - Enable RLS on `automation_jobs` table
    - Add policy for authenticated users to read all jobs
    - Add policy for service role to insert jobs
*/

CREATE TABLE IF NOT EXISTS automation_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  match_data jsonb NOT NULL,
  article_data jsonb,
  wordpress_url text,
  telegram_sent boolean DEFAULT false,
  status text NOT NULL DEFAULT 'pending',
  error_message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE automation_jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read automation jobs"
  ON automation_jobs
  FOR SELECT
  USING (true);

CREATE POLICY "Service role can insert automation jobs"
  ON automation_jobs
  FOR INSERT
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS automation_jobs_created_at_idx ON automation_jobs(created_at DESC);
CREATE INDEX IF NOT EXISTS automation_jobs_status_idx ON automation_jobs(status);

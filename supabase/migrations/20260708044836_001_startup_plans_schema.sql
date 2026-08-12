/*
# Create startup_plans table (single-tenant, no auth)

1. New Tables
- `startup_plans`
  - `id` (uuid, primary key)
  - `user_name` (text, not null) - Full name of the user
  - `user_email` (text, not null) - Email of the user
  - `startup_category` (text, not null) - Category selected
  - `interests` (text, not null) - User interests
  - `skills` (text, not null) - User skills
  - `budget` (text, not null) - Budget range
  - `country` (text, not null) - Country
  - `target_audience` (text, not null) - Target audience description
  - `business_type` (text, not null) - Online/Offline/Hybrid
  - `startup_name` (text) - AI generated name
  - `tagline` (text) - AI generated tagline
  - `business_idea` (text) - AI generated business idea
  - `problem_statement` (text) - Problem being solved
  - `solution` (text) - Proposed solution
  - `unique_selling_proposition` (text) - USP
  - `target_customers` (text) - Target customer details
  - `customer_persona` (jsonb) - Detailed persona
  - `competitor_analysis` (jsonb) - Competitor data
  - `revenue_model` (text) - Revenue model description
  - `marketing_strategy` (text) - Marketing approach
  - `swot_analysis` (jsonb) - SWOT data
  - `estimated_investment` (text) - Initial investment needed
  - `expected_revenue` (text) - Expected monthly revenue
  - `growth_plan` (text) - Business growth plan
  - `risks` (text) - Potential risks
  - `funding_suggestions` (text) - Funding recommendations
  - `launch_plan` (jsonb) - 30-day launch plan
  - `elevator_pitch` (text) - Short pitch
  - `investor_pitch` (text) - Investor pitch
  - `success_score` (integer) - 0-100 score
  - `improvement_suggestions` (text) - AI suggestions
  - `logo_prompt` (text) - AI logo generation prompt
  - `social_media_posts` (jsonb) - Social media content
  - `is_saved` (boolean, default false) - Whether user saved this plan
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `startup_plans`.
- Allow anon + authenticated CRUD because the data is intentionally shared/public (no auth required).
*/

CREATE TABLE IF NOT EXISTS startup_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_name text NOT NULL,
  user_email text NOT NULL,
  startup_category text NOT NULL,
  interests text NOT NULL,
  skills text NOT NULL,
  budget text NOT NULL,
  country text NOT NULL,
  target_audience text NOT NULL,
  business_type text NOT NULL,
  startup_name text,
  tagline text,
  business_idea text,
  problem_statement text,
  solution text,
  unique_selling_proposition text,
  target_customers text,
  customer_persona jsonb,
  competitor_analysis jsonb,
  revenue_model text,
  marketing_strategy text,
  swot_analysis jsonb,
  estimated_investment text,
  expected_revenue text,
  growth_plan text,
  risks text,
  funding_suggestions text,
  launch_plan jsonb,
  elevator_pitch text,
  investor_pitch text,
  success_score integer DEFAULT 0,
  improvement_suggestions text,
  logo_prompt text,
  social_media_posts jsonb,
  is_saved boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE startup_plans ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_startup_plans" ON startup_plans;
CREATE POLICY "anon_select_startup_plans" ON startup_plans FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_startup_plans" ON startup_plans;
CREATE POLICY "anon_insert_startup_plans" ON startup_plans FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_startup_plans" ON startup_plans;
CREATE POLICY "anon_update_startup_plans" ON startup_plans FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_startup_plans" ON startup_plans;
CREATE POLICY "anon_delete_startup_plans" ON startup_plans FOR DELETE
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_startup_plans_saved ON startup_plans(is_saved);
CREATE INDEX IF NOT EXISTS idx_startup_plans_created ON startup_plans(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_startup_plans_category ON startup_plans(startup_category);
CREATE INDEX IF NOT EXISTS idx_startup_plans_email ON startup_plans(user_email);
CREATE TABLE public.scorecard_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  organization text NOT NULL,
  answers integer[] NOT NULL,
  score integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT scorecard_name_valid CHECK (char_length(btrim(name)) BETWEEN 1 AND 100),
  CONSTRAINT scorecard_email_valid CHECK (char_length(email) BETWEEN 3 AND 255 AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  CONSTRAINT scorecard_organization_valid CHECK (char_length(btrim(organization)) BETWEEN 1 AND 200),
  CONSTRAINT scorecard_answers_valid CHECK (cardinality(answers) = 12 AND array_ndims(answers) = 1 AND array_position(answers, NULL) IS NULL AND answers <@ ARRAY[0,1,2,3]),
  CONSTRAINT scorecard_score_valid CHECK (score BETWEEN 0 AND 100)
);
GRANT INSERT ON public.scorecard_submissions TO anon, authenticated;
GRANT ALL ON public.scorecard_submissions TO service_role;
ALTER TABLE public.scorecard_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit completed scorecards" ON public.scorecard_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);
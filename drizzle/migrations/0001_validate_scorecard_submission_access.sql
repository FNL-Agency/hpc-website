ALTER POLICY "Visitors can submit completed scorecards" ON public.scorecard_submissions
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND char_length(email) BETWEEN 3 AND 255
  AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  AND char_length(btrim(organization)) BETWEEN 1 AND 200
  AND cardinality(answers) = 12
  AND array_ndims(answers) = 1
  AND array_lower(answers, 1) = 1
  AND array_position(answers, NULL) IS NULL
  AND answers <@ ARRAY[0,1,2,3]
  AND score BETWEEN 0 AND 100
  AND score = round((answers[1] + answers[2] + answers[3] + answers[4] + answers[5] + answers[6] + answers[7] + answers[8] + answers[9] + answers[10] + answers[11] + answers[12]) * 100.0 / 36)::integer
);
import { z } from 'zod';
import { MAX_ANSWER, SCORECARD_QUESTIONS } from '@/data/scorecard';

export const scorecardCaptureSchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100),
  email: z.string().trim().email('Please enter a valid email address.').max(255).transform((value) => value.toLowerCase()),
  organization: z.string().trim().min(1, 'Please enter your organization.').max(200),
  answers: z.array(z.number().int().min(0).max(MAX_ANSWER)).length(SCORECARD_QUESTIONS.length),
});

export function scoreForAnswers(answers: number[]) {
  return Math.round(answers.reduce((sum, answer) => sum + answer, 0) / (SCORECARD_QUESTIONS.length * MAX_ANSWER) * 100);
}
import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { scorecardCaptureSchema, scoreForAnswers } from './scorecard-capture';
import { bandFor } from '@/data/scorecard';
import type { Database } from '@/integrations/supabase/types';

export const submitScorecard = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => scorecardCaptureSchema.parse(input))
  .handler(async ({ data }) => {
    const url = process.env['SUPABASE_URL'];
    const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
    if (!url || !key) throw new Error('Scorecard capture is unavailable. Please try again.');
    // Public insert-only credentials: submissions cannot be read by visitors.
    const client = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
        headers.set('apikey', key);
        return fetch(input, { ...init, headers });
      } },
    });
    const id = crypto.randomUUID();
    const score = scoreForAnswers(data.answers);
    const { error } = await client.from('scorecard_submissions').insert({ id, ...data, score });
    if (error) throw new Error('Your details could not be saved. Please try again.');
    let notified = false;
    try {
      const { sendTemplateEmail } = await import('@/lib/email-templates/send-email');
      const result = await sendTemplateEmail('scorecard-submission', 'executive@hpc.agency', {
        templateData: { ...data, score, band: bandFor(score).label },
        idempotencyKey: `scorecard-submission-${id}`,
        replyTo: data.email,
      });
      notified = result.sent;
    } catch {
      // The stored lead remains available even if the notification cannot send.
      console.error('Scorecard owner notification failed; submission retained.');
    }
    return { success: true, notified };
  });
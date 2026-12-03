import { useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { Button } from '@/components/ui/button';
import { scorecardCaptureSchema } from '@/lib/scorecard-capture';
import { submitScorecard } from '@/lib/scorecard.functions';

export default function ScorecardCapture({ answers, onComplete, onBack }: {
  answers: (number | null)[];
  onComplete: () => void;
  onBack: () => void;
}) {
  const submit = useServerFn(submitScorecard);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  return (
    <div className="scorecard-stage active">
      <section className="scorecard-quiz-section">
        <div className="scorecard-quiz-container scorecard-capture-container">
          <span className="eyebrow">Scorecard complete</span>
          <h1 className="scorecard-capture-title">Your results are <em className="serif">ready.</em></h1>
          <form className="scorecard-capture-form" onSubmit={async (event) => {
            event.preventDefault();
            if (pending) return;
            const form = new FormData(event.currentTarget);
            const parsed = scorecardCaptureSchema.safeParse({
              name: form.get('name'), email: form.get('email'), organization: form.get('organization'), answers,
            });
            if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? 'Please check your details.'); return; }
            setPending(true);
            setError('');
            try {
              await submit({ data: parsed.data });
              onComplete();
            } catch {
              setError('Your details could not be saved. Please try again. Your answers are still here.');
            } finally { setPending(false); }
          }}>
            <label htmlFor="scorecard-name">Name</label>
            <input id="scorecard-name" name="name" autoComplete="name" required maxLength={100} disabled={pending} />
            <label htmlFor="scorecard-email">Email</label>
            <input id="scorecard-email" name="email" type="email" autoComplete="email" required maxLength={255} disabled={pending} />
            <label htmlFor="scorecard-organization">Organization</label>
            <input id="scorecard-organization" name="organization" autoComplete="organization" required maxLength={200} disabled={pending} />
            {error && <p className="scorecard-capture-error" role="alert">{error}</p>}
            <Button type="submit" className="btn btn-primary btn-large scorecard-capture-submit" disabled={pending}>
              {pending ? 'Saving…' : 'Get my results'} <span className="arrow">→</span>
            </Button>
          </form>
          <Button variant="ghost" className="quiz-back" onClick={onBack} disabled={pending}>← Back to answers</Button>
        </div>
      </section>
    </div>
  );
}
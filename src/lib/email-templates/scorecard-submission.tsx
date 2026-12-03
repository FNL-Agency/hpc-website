import { Body, Container, Head, Heading, Html, Preview, Text } from '@react-email/components';
import type { TemplateEntry } from './registry';

interface Props { name?: string; email?: string; organization?: string; score?: number; band?: string }

function ScorecardSubmission({ name, email, organization, score, band }: Props) {
  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>New HPC scorecard completed by {name ?? 'a visitor'}</Preview>
      <Body style={{ backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }}>
        <Container style={{ padding: '24px 28px' }}>
          <Heading>New HPC scorecard submission</Heading>
          <Text><strong>Name:</strong> {name}</Text>
          <Text><strong>Email:</strong> {email}</Text>
          <Text><strong>Organization:</strong> {organization}</Text>
          <Text><strong>Readiness score:</strong> {score}/100 · {band}</Text>
        </Container>
      </Body>
    </Html>
  );
}

export const template = {
  component: ScorecardSubmission,
  subject: 'New HPC readiness scorecard submission',
  displayName: 'Scorecard submission',
  to: 'executive@hpc.agency',
  previewData: { name: 'Example Visitor', email: 'visitor@example.org', organization: 'Example Nonprofit', score: 67, band: '90 days of prep' },
} satisfies TemplateEntry;
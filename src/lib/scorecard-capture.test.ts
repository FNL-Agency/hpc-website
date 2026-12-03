import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scorecardCaptureSchema, scoreForAnswers } from './scorecard-capture';

const complete = { name: 'Test Visitor', email: 'test@example.org', organization: 'Example Organization', answers: Array<number>(12).fill(2) };

test('name is required to unlock results', () => {
  assert.equal(scorecardCaptureSchema.safeParse({ ...complete, name: ' ' }).success, false);
});
test('a valid email is required to unlock results', () => {
  assert.equal(scorecardCaptureSchema.safeParse({ ...complete, email: 'invalid' }).success, false);
});
test('organization is required to unlock results', () => {
  assert.equal(scorecardCaptureSchema.safeParse({ ...complete, organization: ' ' }).success, false);
});
test('all twelve answers are required before contact capture', () => {
  assert.equal(scorecardCaptureSchema.safeParse({ ...complete, answers: Array<number>(11).fill(2) }).success, false);
  assert.equal(scorecardCaptureSchema.safeParse(complete).success, true);
  assert.equal(scoreForAnswers(complete.answers), 67);
});
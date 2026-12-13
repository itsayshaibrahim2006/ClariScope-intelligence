import assert from 'node:assert/strict';
import test from 'node:test';
import { countHighPriorityOpenQuestions } from './dashboardStats.js';

test('counts pending critical and high-priority questions only', () => {
  assert.equal(countHighPriorityOpenQuestions([
    { priority: 'critical', status: 'pending' },
    { priority: 'high', status: 'pending' },
    { priority: 'medium', status: 'pending' },
    { priority: 'critical', status: 'approved' },
  ]), 2);
});

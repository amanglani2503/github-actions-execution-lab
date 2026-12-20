import { test } from 'node:test';
import assert from 'node:assert/strict';
import { message } from './message.js';
test('application message', () => assert.equal(message(), 'GitHub Actions Execution Lab'));

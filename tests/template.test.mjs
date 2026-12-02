import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { buildMessage, mailtoHref } = require('../template.js');

const empty = { name: '', role: '', town: '', official: '', proposal: '', why: '' };

test('body includes the three asks', () => {
  const { body } = buildMessage({ ...empty, proposal: 'x', why: 'y' });
  assert.ok(body.includes('public disclosure of expected electricity and water demand'));
  assert.ok(body.includes('review of pollution impacts'));
  assert.ok(body.includes('opportunities for community input before development decisions are finalized'));
});

test('uses proposal and why', () => {
  const { body } = buildMessage({
    ...empty,
    proposal: 'the data center proposed at the old GM site',
    why: 'my family relies on the city water supply',
  });
  assert.ok(body.includes('the data center proposed at the old GM site'));
  assert.ok(body.includes('my family relies on the city water supply'));
});

test('subject is fixed', () => {
  assert.equal(buildMessage(empty).subject, 'Request for transparency on data center development');
});

test('blank optional fields read naturally', () => {
  const { body } = buildMessage({ ...empty, proposal: 'a proposal', why: 'a reason' });
  assert.ok(body.startsWith('Dear official,'), body.slice(0, 40));
  assert.ok(!body.includes(',,'));
  assert.ok(!/[^\n] {2,}/.test(body), 'no double spaces');
  assert.ok(!body.includes(' from .'));
  assert.ok(!body.includes(' in .'));
  assert.ok(!body.includes('undefined'));
});

test('official name used in greeting when given', () => {
  const { body } = buildMessage({ ...empty, official: 'Council Member Rivera' });
  assert.ok(body.startsWith('Dear Council Member Rivera,'));
});

test('blank required fields use placeholders', () => {
  const { body } = buildMessage(empty);
  assert.ok(body.includes('[your proposal or concern]'));
  assert.ok(body.includes('[why it matters to you]'));
});

test('role phrasing', () => {
  const { body } = buildMessage({ ...empty, role: 'student', town: 'Madison' });
  assert.ok(body.includes('a student in Madison'), body);
  const pro = buildMessage({ ...empty, role: 'professional', town: 'Janesville' }).body;
  assert.ok(pro.includes('a working professional in Janesville'), pro);
  const res = buildMessage({ ...empty, town: 'Beloit' }).body;
  assert.ok(res.includes('a resident of Beloit'), res);
});

test('signature uses name when given', () => {
  assert.ok(buildMessage({ ...empty, name: 'Sam Lee' }).body.trimEnd().endsWith('Sincerely,\nSam Lee'));
});

test('blank optional name leaves no placeholder in the message', () => {
  const { body } = buildMessage({ ...empty, proposal: 'a plan', why: 'a reason' });
  assert.ok(!body.includes('[your name]'), body.slice(-40));
  assert.ok(body.trimEnd().endsWith('Sincerely,'), body.slice(-40));
});

test('trailing punctuation in answers does not double up', () => {
  const { body } = buildMessage({ ...empty, proposal: 'The new plant!', why: 'families like mine?' });
  assert.ok(body.includes('about The new plant. '), body);
  assert.ok(body.includes('because families like mine.'), body);
  assert.ok(!/[.!?,][.!?,]/.test(body.replace(/\.\.\./g, '')), 'no doubled punctuation');
});

test('official typed with a greeting is not doubled', () => {
  const { body } = buildMessage({ ...empty, official: 'Dear Senator Smith,' });
  assert.ok(body.startsWith('Dear Senator Smith,\n'), body.slice(0, 40));
});

test('inputs are trimmed', () => {
  const { body } = buildMessage({ ...empty, official: '  Rep. Kim  ', proposal: '  a plan  ', why: ' x ' });
  assert.ok(body.startsWith('Dear Rep. Kim,'));
  assert.ok(body.includes('a plan'));
  assert.ok(!body.includes('  a plan'));
});

test('mailto encodes', () => {
  const href = mailtoHref(buildMessage({ ...empty, proposal: 'A & B? #1\nnext' }));
  assert.ok(href.startsWith('mailto:?subject='));
  assert.ok(href.includes('&body='));
  const body = href.split('&body=')[1];
  for (const enc of ['%26', '%3F', '%23', '%0A']) assert.ok(body.includes(enc), enc);
  assert.ok(!body.includes('&'), 'no raw ampersand in body');
});

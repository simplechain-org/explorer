const test = require('node:test');
const assert = require('node:assert/strict');
const DiffFormatter = require('../utils/diffformatter');
const HexFormatter = require('../utils/hexformatter');

const diff = new DiffFormatter();
const hex = new HexFormatter();

test('diffformatter keeps existing ranges unchanged', () => {
  assert.equal(diff.format(1234), '1234');
  assert.equal(diff.format(12345), '12.345 K');
  assert.equal(diff.format(1234567), '1.235 M');
  assert.equal(diff.format(123456789012345), '123.457 T');
});

test('diffformatter does not return undefined for large difficulties', () => {
  assert.equal(diff.format('1234567890123456'), '1.235 P');
  assert.equal(diff.format('1234567890123456789012'), '1.235 Z');
});

test('hexformatter handles null, undefined and 0x-prefixed input', () => {
  assert.equal(hex.format(null), '');
  assert.equal(hex.format(undefined), '');
  assert.equal(hex.format('0x48656c6c6f'), 'Hello');
  assert.equal(hex.format('48656c6c6f'), 'Hello');
});

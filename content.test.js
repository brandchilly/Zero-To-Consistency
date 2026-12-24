import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import * as content from './src/content.js'
import { disclaimer, privacy } from './src/legal.js'

const app = readFileSync('src/App.jsx', 'utf8')
const chain = readFileSync('src/Chain.jsx', 'utf8')

test('SEBI disclaimer appears near the top, beside booking and in the footer', () => {
  assert.equal(app.match(/<Disclaimer \/>/g).length, 3)
  assert.match(content.sebiDisclaimer, /trading psychology only.*outside SEBI’s purview/)
})

test('policies keep every clause from the PDFs', () => {
  assert.equal(disclaimer.sections.length, 1 + 10)
  assert.equal(privacy.sections.length, 1 + 14)
  for (const s of [...disclaimer.sections, ...privacy.sections]) assert.ok(s.blocks.length, s.title)
})

test('ebook download points at a real PDF', () => {
  assert.equal(readFileSync(`public/${content.ebook.file}`).subarray(0, 5).toString(), '%PDF-')
})

test('home page makes no banned claims', () => {
  // The owner asked for this one ebook heading by name. Any other use still fails.
  const copy = JSON.stringify(content) + chain + app.replace('What’s <mark>blocking</mark> your consistent profits', '')
  assert.doesNotMatch(copy, /consistent profits?|5000|money.?back|\breturns of\b|nifty|sensex|reliance/i)
})

test('links follow the hosting folder, so the site works on github.io', () => {
  const legalPage = readFileSync('src/LegalPage.jsx', 'utf8')
  assert.doesNotMatch(app + chain + legalPage, /(src|href|srcSet)="\//)
})

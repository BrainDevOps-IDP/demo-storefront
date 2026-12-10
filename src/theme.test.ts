import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const src = join(__dirname)
const theme = readFileSync(join(src, 'theme.css'), 'utf8')
const TOKENS = ['--color-primary', '--color-accent', '--color-bg', '--color-text', '--font-heading', '--font-body']

describe('theme tokens', () => {
  it.each(TOKENS)('%s is defined exactly once in theme.css', (token) => {
    const matches = theme.match(new RegExp(`^\\s*${token}:\\s*[^;]+;`, 'gm')) ?? []
    expect(matches).toHaveLength(1)
  })

  it('keeps hard-coded colors out of every file except theme.css', () => {
    const files = readdirSync(src).filter((f) => /\.(css|tsx)$/.test(f) && f !== 'theme.css')
    for (const f of files) {
      const text = readFileSync(join(src, f), 'utf8')
      expect(text, f).not.toMatch(/#[0-9a-fA-F]{3,8}\b/)
    }
  })
})

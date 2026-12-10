import { render, screen, cleanup } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'
import { content } from './content'

afterEach(() => {
  cleanup()
  content.banner = ''
})

describe('App', () => {
  it('shows the hero title and call to action from content', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(content.hero.title)
    expect(screen.getByRole('link', { name: content.hero.cta })).toBeTruthy()
  })

  it('shows one card per feature', () => {
    render(<App />)
    for (const f of content.features) expect(screen.getByText(f.title)).toBeTruthy()
  })

  it('shows the banner only when content.banner has text', () => {
    render(<App />)
    expect(screen.queryByRole('status')).toBeNull()
    cleanup()
    content.banner = 'Free shipping this week'
    render(<App />)
    expect(screen.getByRole('status').textContent).toBe('Free shipping this week')
  })
})

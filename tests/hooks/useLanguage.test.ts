import { renderHook, act } from '@testing-library/react'
import useLanguage from '../../src/hooks/useLanguage'
import { findLanguage } from '../../src/data/languages'

const setBrowserLanguages = (languages: string[]) =>
  Object.defineProperty(navigator, 'languages', { value: languages, configurable: true })

beforeEach(() => localStorage.clear())
afterEach(() => setBrowserLanguages(['en-US']))

test('defaults to the first supported browser language', () => {
  setBrowserLanguages(['fr-FR', 'de-AT', 'en-US'])
  const { result } = renderHook(() => useLanguage())
  expect(result.current[0].id).toBe('de')
})

test('falls back to English when no browser language is supported', () => {
  setBrowserLanguages(['fr-FR', 'ja'])
  const { result } = renderHook(() => useLanguage())
  expect(result.current[0].id).toBe('en')
})

test('remembers the chosen language', () => {
  const first = renderHook(() => useLanguage())
  act(() => first.result.current[1](findLanguage('es')!))
  expect(first.result.current[0].id).toBe('es')

  const second = renderHook(() => useLanguage())
  expect(second.result.current[0].id).toBe('es')
})

import { render, fireEvent } from '@testing-library/react'
import { LanguageSwitcher } from '../../src/components/LanguageSwitcher'
import { LANGUAGES, findLanguage } from '../../src/data/languages'

test('lists every language and selects the current one', () => {
  const { getByRole } = render(<LanguageSwitcher value={findLanguage('ru')!} onChange={() => {}} />)
  const select = getByRole('combobox', { name: /keyboard language/i }) as HTMLSelectElement
  expect(select.options).toHaveLength(LANGUAGES.length)
  expect(select.value).toBe('ru')
})

test('calls onChange with the chosen language and drops focus', () => {
  const onChange = vi.fn()
  const { getByRole } = render(<LanguageSwitcher value={findLanguage('en')!} onChange={onChange} />)
  const select = getByRole('combobox', { name: /keyboard language/i })
  select.focus()
  fireEvent.change(select, { target: { value: 'de' } })
  expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ id: 'de' }))
  expect(select).not.toHaveFocus()
})

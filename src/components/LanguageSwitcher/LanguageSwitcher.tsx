import type { ChangeEvent } from 'react'
import { LANGUAGES, findLanguage, type Language } from '../../data/languages'
import styles from './LanguageSwitcher.module.css'

interface LanguageSwitcherProps {
  value: Language
  onChange: (language: Language) => void
}

export default function LanguageSwitcher({ value, onChange }: LanguageSwitcherProps) {
  const select = (event: ChangeEvent<HTMLSelectElement>) => {
    const language = findLanguage(event.target.value)
    if (language) onChange(language)
    // Drop focus so the next key press tests the keyboard instead of changing the language.
    event.target.blur()
  }

  return (
    <label className={styles.switcher}>
      <span className={styles.label}>Keyboard language</span>
      <select className={styles.select} value={value.id} onChange={select}>
        {LANGUAGES.map(language => (
          <option key={language.id} value={language.id}>
            {language.name}
          </option>
        ))}
      </select>
    </label>
  )
}

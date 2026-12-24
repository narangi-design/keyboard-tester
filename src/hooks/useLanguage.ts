import { useState } from 'react'
import { DEFAULT_LANGUAGE, findLanguage, type Language } from '../data/languages'

const STORAGE_KEY = 'keyboard-language'

function readStoredLanguage(): Language | undefined {
  try {
    return findLanguage(localStorage.getItem(STORAGE_KEY))
  } catch {
    return undefined
  }
}

// Pick the first browser language we have legends for, e.g. "de-AT" -> de.
function detectBrowserLanguage(): Language | undefined {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const language = findLanguage(tag.split('-')[0].toLowerCase())
    if (language) return language
  }
  return undefined
}

export default function useLanguage() {
  const [language, setLanguageState] = useState<Language>(
    () => readStoredLanguage() ?? detectBrowserLanguage() ?? DEFAULT_LANGUAGE
  )

  const setLanguage = (next: Language) => {
    setLanguageState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next.id)
    } catch {
      // Storage can be unavailable (private mode); the choice then lasts until reload.
    }
  }

  return [language, setLanguage] as const
}

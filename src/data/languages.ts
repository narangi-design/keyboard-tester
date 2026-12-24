import ru from './legends/ru.json'
import de from './legends/de.json'
import es from './legends/es.json'

export type LanguageId = 'en' | 'ru' | 'es' | 'de'

export interface Language {
  id: LanguageId
  label: string
  name: string
  // Key code -> legend. Keys that are missing keep their English legend.
  legends: Partial<Record<KeyCode, string>>
  // Non-Latin layouts print the Latin legend too, as real keyboards do.
  dual: boolean
}

export const LANGUAGES: Language[] = [
  { id: 'en', label: 'EN', name: 'English', legends: {}, dual: false },
  { id: 'ru', label: 'RU', name: 'Русский', legends: ru, dual: true },
  { id: 'es', label: 'ES', name: 'Español', legends: es, dual: false },
  { id: 'de', label: 'DE', name: 'Deutsch', legends: de, dual: false },
]

export const DEFAULT_LANGUAGE = LANGUAGES[0]

export function findLanguage(id: string | null | undefined): Language | undefined {
  return LANGUAGES.find(language => language.id === id)
}

export interface Legend {
  primary: string
  secondary?: string
}

export function getLegend(code: KeyCode, englishSymbol: string, language: Language): Legend {
  const local = language.legends[code]
  if (!local || local === englishSymbol) {
    return { primary: englishSymbol }
  }
  return language.dual
    ? { primary: englishSymbol, secondary: local }
    : { primary: local }
}

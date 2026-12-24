import { LANGUAGES, findLanguage, getLegend } from '../../src/data/languages'
import KeyModel from '../../src/components/Key/key-model'

const lang = (id: string) => findLanguage(id)!

test('English keeps the original legends', () => {
  expect(getLegend('KeyQ', 'Q', lang('en'))).toEqual({ primary: 'Q' })
})

test('Russian shows the Latin legend with the Cyrillic one as secondary', () => {
  expect(getLegend('KeyQ', 'Q', lang('ru'))).toEqual({ primary: 'Q', secondary: 'Й' })
})

test('German and Spanish replace the legend', () => {
  expect(getLegend('KeyY', 'Y', lang('de'))).toEqual({ primary: 'Z' })
  expect(getLegend('Semicolon', ';', lang('es'))).toEqual({ primary: 'Ñ' })
})

test('keys without a local legend keep the English one', () => {
  expect(getLegend('Enter', 'Enter', lang('ru'))).toEqual({ primary: 'Enter' })
  expect(getLegend('Digit1', '1', lang('de'))).toEqual({ primary: '1' })
})

test('every legend refers to a key that exists on the keyboard', () => {
  const codes = new Set(KeyModel.getAllKeys().map(k => k.code))
  for (const language of LANGUAGES) {
    for (const code of Object.keys(language.legends)) {
      expect(codes, `${language.id}: ${code}`).toContain(code)
    }
  }
})

import { useEffect, useState } from 'react'
import { Keyboard } from './components/Keyboard'
import { KeyModel } from './components/Key'
import { MobileOverlay } from './components/MobileOverlay'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import useKeyStates from './hooks/useKeyStates'
import useLanguage from './hooks/useLanguage'

function App() {
  const keys = KeyModel.getAllKeys()
  const keyStates = useKeyStates()
  const [language, setLanguage] = useLanguage()
  const [keyboardDetected, setKeyboardDetected] = useState(false)

  // A keydown without a focused text field can only come from a physical
  // keyboard, so a touch device that sends one has a keyboard connected.
  useEffect(() => {
    const onKeyDown = () => setKeyboardDetected(true)
    window.addEventListener('keydown', onKeyDown, { once: true })
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      {!keyboardDetected && <MobileOverlay />}
      <header className="header">
        <div>
          <h1>Test your keyboard</h1>
          <p>1. F11 won't light up, but you'll know it works when the browser goes fullscreen. :&#41;</p>
          <p>2. The Windows key will only light up as pressed and steal the focus from the window.</p>
        </div>
        <LanguageSwitcher value={language} onChange={setLanguage} />
      </header>
      <div className={`app ${keyboardDetected ? 'keyboard-detected' : ''}`}>
        <Keyboard keys={keys} keyStates={keyStates} language={language}></Keyboard>
      </div>
    </>
  )
}

export default App

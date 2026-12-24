import { useEffect, useState } from 'react'
import { Keyboard } from './components/Keyboard'
import { KeyModel } from './components/Key'
import { MobileOverlay } from './components/MobileOverlay'
import useKeyStates from './hooks/useKeyStates'

function App() {
  const keys = KeyModel.getAllKeys()
  const keyStates = useKeyStates()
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
      <div className={`app ${keyboardDetected ? 'keyboard-detected' : ''}`}>
        <Keyboard keys={keys} keyStates={keyStates}></Keyboard>
      </div>
    </>
  )
}

export default App

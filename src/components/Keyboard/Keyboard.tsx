import { KeyView, KeyModel } from '../Key'
import { DEFAULT_LANGUAGE, getLegend, type Language } from '../../data/languages'
import styles from './Keyboard.module.css'

interface KeyboardDescription {
    keys: KeyModel[]
    keyStates: Map<KeyCode, KeyState>
    language?: Language
}

export default function Keyboard(descr: KeyboardDescription) {
    const language = descr.language ?? DEFAULT_LANGUAGE
    return (
        <div className={styles.keyboard}>
            {descr.keys.map(k =>
                <div
                    key={k.code}
                    className={`${styles[k.code]} ${styles[k.width]} ${styles[k.row]}`}>
                    <KeyView
                        keyModel={k}
                        state={descr.keyStates.get(k.code)}
                        legend={getLegend(k.code, k.symbol, language)}
                    />
                </div>
            )}
        </div>
    )
}

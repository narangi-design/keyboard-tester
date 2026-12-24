import KeyModel from './key-model'
import type { Legend } from '../../data/languages'
import styles from './KeyView.module.css'

interface KeyDescription {
    keyModel: KeyModel
    state?: KeyState
    legend?: Legend
}

export default function KeyView(descr: KeyDescription) {
    const keyModel = descr.keyModel
    const legend = descr.legend ?? { primary: keyModel.symbol }
    return (
        <div
            className={`${styles.key} ${descr.state ? styles[descr.state] : ''}`}
            data-code={`${keyModel.code}`}>
            <p>{legend.primary}</p>
            {legend.secondary && <p className={styles.secondary}>{legend.secondary}</p>}
        </div>
    )
}

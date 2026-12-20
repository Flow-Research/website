import { useState } from 'react'
import { Minus, Plus } from '@phosphor-icons/react'
import styles from './CommonQuestions.module.css'
import { commonQuestions } from '../data/commonQuestions.js'

export default function CommonQuestions() {
  const [openId, setOpenId] = useState(null)

  const toggle = (id) => {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section className={styles.section} aria-labelledby="faq-heading">
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow} id="faq-heading">Common questions about Flow Research</p>
        </div>

        <div className={styles.list}>
          {commonQuestions.map((item) => {
            const isOpen = openId === item.id
            const panelId = `faq-panel-${item.id}`
            const buttonId = `faq-button-${item.id}`

            return (
              <div className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`} key={item.id}>
                <h3 className={styles.questionWrap}>
                  <button
                    id={buttonId}
                    type="button"
                    className={styles.question}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                  >
                    <span className={styles.questionText}>{item.question}</span>
                    <span className={styles.icon} aria-hidden="true">
                      <Plus size={20} weight="regular" className={styles.iconPlus} />
                      <Minus size={20} weight="regular" className={styles.iconMinus} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={styles.answerOuter}
                  aria-hidden={!isOpen}
                >
                  <div className={styles.answerInner}>
                    <p className={styles.answer}>{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

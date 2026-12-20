import { useState } from 'react'
import { Plus, Minus } from '@phosphor-icons/react'
import styles from './ResearchIntroduction.module.css'

const principles = [
  {
    number: '01',
    title: 'People guide the work',
    body: 'People bring intent, context and judgment. Agents bring speed, memory and persistence. The tools we build should help people direct the work, understand what is happening and step in when needed.',
  },
  {
    number: '02',
    title: 'Useful contributions should be visible',
    body: 'Behind every result are people who framed the problem, built something, tested an idea or caught a mistake. Their contributions should be recorded, reviewed and recognised.',
  },
  {
    number: '03',
    title: 'Collaboration creates shared value',
    body: 'Useful work should open up further opportunity. We are building toward systems where accepted contributions can support fair compensation, lasting reputation and the capacity to take on more demanding work.',
  },
]

export default function ResearchIntroduction() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section className={styles.section} aria-labelledby="be-part-heading">
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <div className={styles.left}>
            <h2 id="be-part-heading" className={styles.heading}>Creative Freedom built on Value Exchange</h2>
            <button type="button" className={styles.cta}>
              Work with us
            </button>
          </div>

          <div className={styles.content}>
            <p className={styles.text}>
              The internet expanded what people can do together. It gave us access to knowledge, markets, communities and work. It helped ideas travel farther, faster and with more force than ever before.
            </p>
            <p className={`${styles.text} ${styles.textBold}`}>
              AI opens up new possibilities and progress.
            </p>
            <p className={styles.text}>
              We believe that progress should give people more control over their work, make their contributions visible and help them share fairly in the value they create.
            </p>
          </div>
        </div>

        <div className={styles.accordion} aria-label="Principles">
          {principles.map((item, index) => {
            const isOpen = openIndex === index
            const contentId = `ri-acc-${index}`
            return (
              <div className={styles.accordionItem} key={item.number}>
                <button
                  type="button"
                  className={styles.accordionTrigger}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => toggle(index)}
                >
                  <span className={styles.accordionLabel}>
                    <span className={styles.accordionNumber}>{item.number}</span>
                    <span className={styles.accordionTitle}>{item.title}</span>
                  </span>
                  <span className={styles.accordionIcon} aria-hidden="true">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <div
                  id={contentId}
                  className={`${styles.accordionPanel} ${isOpen ? styles.accordionPanelOpen : ''}`}
                  role="region"
                >
                  <div className={styles.accordionPanelInner}>
                    <p className={styles.accordionBody}>{item.body}</p>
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

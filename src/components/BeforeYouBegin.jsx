import { beforeYouBegin } from '../data/dashboardContent';
import GlossaryText from './GlossaryText';
import styles from './BeforeYouBegin.module.css';

export default function BeforeYouBegin({ onOpenInfoPage }) {
  return (
    <section className={styles.section} id="before-you-begin">
      <div className={styles.container}>
        <div className={styles.intro}>
          <p className={styles.label}>{beforeYouBegin.label}</p>
          <h2 className={styles.heading}>{beforeYouBegin.heading}</h2>
          <p className={styles.introText}><GlossaryText>{beforeYouBegin.intro}</GlossaryText></p>
        </div>

        <div className={styles.cardRow}>
          {beforeYouBegin.boxes.map((box) => (
            <button
              type="button"
              key={box.id}
              className={styles.lawCard}
              style={{ '--box-color': box.color, '--box-tint': box.tint }}
              onClick={() => onOpenInfoPage(box.id)}
            >
              <span className={styles.lawCardTopline}>
                <span>Before you begin · {box.number}</span>
                <span aria-hidden="true">↗</span>
              </span>
              <span className={styles.lawCardTitle}>{box.title}</span>
              <span className={styles.lawCardSummary}>{box.lead}</span>
              <span className={styles.lawCardAction}>Open topic <span aria-hidden="true">→</span></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

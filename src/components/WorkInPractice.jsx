import engagementPhoto from '../assets/photos/engagement-town-hall.jpg';
import mappingPhoto from '../assets/photos/mapping-public-meeting.jpg';
import hiringPhoto from '../assets/photos/local-hiring-solar.jpg';
import projectPhoto from '../assets/photos/project-firsthand-blockisland.jpg';
import styles from './WorkInPractice.module.css';

const PHOTOS = [
  {
    src: engagementPhoto,
    alt: 'Officials and residents seated together at a public town hall meeting',
    title: 'Engagement that reaches people',
    caption: 'Small-group formats surface concerns that never come up at a podium-and-microphone hearing.',
  },
  {
    src: mappingPhoto,
    alt: 'Residents reviewing exhibit boards and maps at a public meeting',
    title: 'Mapping impacts together',
    caption: 'Joint fact-finding helps separate short-term construction impacts from long-term operational ones.',
  },
  {
    src: hiringPhoto,
    alt: 'Workers installing solar panels on a rooftop',
    title: 'Local hiring and wages',
    caption: 'Construction jobs become durable local careers only when hiring pipelines are written into the agreement.',
  },
  {
    src: projectPhoto,
    alt: 'Offshore wind turbines at the Block Island Wind Farm',
    title: 'Seeing the project firsthand',
    caption: 'Block Island Wind Farm, whose CBA included the reimbursement clause covered in our case studies.',
  },
];

export default function WorkInPractice() {
  return (
    <section className={styles.section} aria-labelledby="practice-heading">
      <div className={styles.container}>
        <div className={styles.intro}>
          <p className={styles.label}>The work in practice</p>
          <h2 className={styles.heading} id="practice-heading">A CBA is built by people, in rooms, over months</h2>
          <p className={styles.subtext}>Every template in this toolkit exists to support a conversation happening somewhere like these.</p>
        </div>

        <div className={styles.grid}>
          {PHOTOS.map((photo) => (
            <figure key={photo.title} className={styles.card}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption>
                <span className={styles.cardTitle}>{photo.title}</span>
                <span className={styles.cardCaption}>{photo.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

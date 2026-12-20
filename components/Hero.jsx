import { ceremony, schedule } from '../data/graduation'
import { portrait } from '../data/photos'
import PhotoSlot from './PhotoSlot'
import styles from './Hero.module.css'

const petals = [
  [5, 8, -3], [13, 10, -7], [22, 7, -1], [36, 11, -5],
  [56, 12, -9], [71, 8, -6], [84, 10, -3], [93, 9, -8],
]

export default function Hero() {
  return <section className={styles.hero} aria-labelledby="hero-title">
    <div className={styles.spread}>
      <div className={styles.heading}>
        <p className="kicker">Graduation invitation</p>
        <h1 id="hero-title" tabIndex={-1}>Meet me on <em>graduation day.</em></h1>
      </div>
      <div className={styles.studio}>
        <figure className={styles.print}>
          <PhotoSlot photo={portrait} priority />
          <figcaption>Class of <em>{schedule.year}</em></figcaption>
        </figure>
        <div className={styles.petals} aria-hidden="true">
          {petals.map(([left, duration, delay]) => <span key={left} style={{
            left: left + '%', animationDuration: duration + 's', animationDelay: delay + 's',
          }} />)}
        </div>
      </div>
      <div className={styles.invite}>
        <p>Come find me after the ceremony. I’d love a photo of the two of us before I hand back the gown.</p>
        <div className={styles.dateline}><time dateTime={ceremony.startsAt}>{schedule.date.replaceAll('/', ' · ')} &nbsp; / &nbsp; {schedule.time}</time><br/>{ceremony.school}</div>
        <a className="action" href="#ceremony">Ceremony details <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>
}

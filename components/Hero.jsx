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
        <p className="kicker">Thiệp mời tốt nghiệp</p>
        <h1 id="hero-title" tabIndex={-1}>Hẹn bạn vào<br/><em>ngày tốt nghiệp.</em></h1>
      </div>
      <div className={styles.studio}>
        <figure className={styles.print}>
          <PhotoSlot photo={portrait} priority />
          <figcaption>Niên khóa <em>{schedule.year}</em></figcaption>
        </figure>
        <div className={styles.petals} aria-hidden="true">
          {petals.map(([left, duration, delay]) => <span key={left} style={{
            left: left + '%', animationDuration: duration + 's', animationDelay: delay + 's',
          }} />)}
        </div>
      </div>
      <div className={styles.invite}>
        <p>Thùy mời bạn đến dự lễ tốt nghiệp và chụp cùng nhau một tấm ảnh kỷ niệm.</p>
        <div className={styles.dateline}><time dateTime={ceremony.startsAt}>{schedule.date.replaceAll('/', ' · ')} &nbsp; / &nbsp; {schedule.time}</time><br/>{ceremony.school}</div>
        <a className="action" href="#ceremony">Thông tin buổi lễ <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>
}

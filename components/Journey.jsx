import { photos } from '../data/photos'
import PhotoSlot from './PhotoSlot'

export default function Journey() {
  return <section id="memories" className="section journey"><p className="kicker">02 / The journey</p><h2>Our university <em>years.</em></h2>
    <ol className="milestones">{['First day on campus', 'Study groups', 'Final exams', 'Graduation day'].map(title => <li key={title}>{title}</li>)}</ol>
    <div className="strip">{photos.slice(0, 3).map(photo => <figure key={photo.id}><PhotoSlot photo={photo}/>{photo.src && <figcaption>{photo.caption}</figcaption>}</figure>)}</div>
  </section>
}

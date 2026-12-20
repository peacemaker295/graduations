import { schedule } from '../data/graduation'

export default function Header() {
  return <header id="invitation" className="masthead">
    <a href="#invitation" className="wordmark"><i>pt.</i> Yearbook {schedule.year}</a>
    <nav aria-label="Main navigation"><a href="#ceremony">Ceremony</a><a href="#memories">Memories</a><a href="#album">Album</a><a href="#reply">RSVP</a></nav>
  </header>
}

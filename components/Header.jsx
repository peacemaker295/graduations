import { schedule } from '../data/graduation'

export default function Header() {
  return <header id="invitation" className="masthead">
    <a href="#invitation" className="wordmark"><i>pt.</i> Kỷ yếu {schedule.year}</a>
    <nav aria-label="Điều hướng chính"><a href="#ceremony">Buổi lễ</a><a href="#album">Album</a><a href="#reply">Phản hồi</a></nav>
  </header>
}

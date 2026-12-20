import { graduate } from '../data/graduation'

const defaultMessage = 'When the ceremony ends, I’ll be the one in a graduation gown looking around for familiar faces. Come find me!\n\nThank you for spending the afternoon with me. Let’s save a little time for a photo together.'

export default function Letter({ guest }) {
  const paragraphs = (guest?.message ?? defaultMessage).split(/\n\s*\n/)
  return <section className="section letter-section"><article className="letter">
    <p className="kicker">A note from Thùy</p>
    <h2>Dear {guest?.name || 'friend'},</h2>
    {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    <p className="signature">{graduate.name}</p>
  </article></section>
}

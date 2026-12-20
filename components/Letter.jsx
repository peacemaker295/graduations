import { graduate } from '../data/graduation'

const defaultMessage = 'Sau buổi lễ, Thùy sẽ mặc áo tốt nghiệp và tìm những gương mặt thân quen. Nhớ đến tìm Thùy nhé!\n\nCảm ơn bạn đã dành buổi chiều đến chung vui. Mình cùng chụp một tấm hình để lưu lại ngày này nha.'

export default function Letter({ guest }) {
  const paragraphs = (guest?.message ?? defaultMessage).split(/\n\s*\n/)
  return <section className="section letter-section"><article className="letter">
    <p className="kicker">Lời nhắn từ Thùy</p>
    <h2>Gửi {guest?.name || 'bạn'},</h2>
    {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    <p className="signature">{graduate.name}</p>
  </article></section>
}
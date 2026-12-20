'use client'
import { useState } from 'react'
import { graduate } from '../data/graduation'

export default function Reply({ guestName = '' }) {
  const [status, setStatus] = useState('')
  function submit(event) {
    event.preventDefault()
    setStatus('Đã ghi nhận phản hồi. Cảm ơn bạn nhé!')
  }
  return <section id="reply" className="section reply">
    <p className="kicker">03 / Phản hồi</p>
    <h2>Bạn sẽ <em>đến chứ?</em></h2>
    <form onSubmit={submit} onChange={() => setStatus('')}>
      <fieldset><legend>Bạn có thể đến dự lễ tốt nghiệp không?</legend>
        <label><input type="radio" name="attendance" value="Mình sẽ đến!" required/> Mình sẽ đến!</label>
        <label><input type="radio" name="attendance" value="Mình không thể đến."/> Mình không thể đến</label>
      </fieldset>
      <label>Tên của bạn<input name="name" autoComplete="name" defaultValue={guestName}/></label>
      <label>Lời nhắn cho Thùy<textarea name="message" rows="3"/></label>
      <button className="action">Gửi lời nhắn</button>
      <small>Bản minh họa sẽ hiển thị xác nhận sau khi gửi.</small>
      <output aria-live="polite">{status}</output>
    </form>
    <footer>{graduate.name} <a href="#invitation">Về đầu thiệp ↑</a></footer>
  </section>
}

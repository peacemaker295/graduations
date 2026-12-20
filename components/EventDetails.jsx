import { ceremony, graduate, schedule } from '../data/graduation'
import Countdown from './Countdown'

export default function EventDetails() {
  const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ceremony.school + ', ' + ceremony.address)
  const [day, , year] = schedule.date.split('/')
  return <section id="ceremony" tabIndex={-1} className="section day">
    <div className="spread">
      <div><p className="kicker">01 / Buổi lễ</p><h2>Hẹn bạn<br/><em>ngày ấy.</em></h2>
        <div className="calendar"><small>{schedule.weekday}</small><strong>{day}</strong><small>{schedule.month} · {year}</small></div>
      </div>
      <div><dl>{[['Tân cử nhân', graduate.name], ['Ngày và giờ', schedule.date + ' · ' + schedule.time], ['Trường', ceremony.school], ['Địa điểm', ceremony.address]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <div className="actions"><a className="action" href={map} target="_blank" rel="noreferrer">Mở bản đồ ↗</a><a className="outline" href="/calendar.ics" download>Lưu lịch ↓</a></div>
      </div>
    </div>
    <Countdown/>
  </section>
}

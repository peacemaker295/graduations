import { ceremony, graduate } from '../../data/graduation'

export function GET() {
  const utc = value => new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const escape = value => value.replaceAll('\\', '\\\\').replaceAll(',', '\\,').replaceAll(';', '\\;').replace(/\r?\n/g, '\\n')
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Graduation//Invitation//EN', 'BEGIN:VEVENT',
    'UID:graduation-phuong-thuy-2026@invitation.local', 'DTSTAMP:' + utc(Date.now()), 'DTSTART:' + utc(ceremony.startsAt),
    'SUMMARY:' + escape(graduate.name + ' – Graduation ceremony'), 'LOCATION:' + escape(ceremony.school + ','),
    ' ' + escape(' ' + ceremony.address), 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n')
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': 'attachment; filename="graduation.ics"' } })
}

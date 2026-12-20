export const graduate = {
  name: 'Lâm Nguyễn Phương Thùy',
  birthday: '20/12/2003',
}

export const ceremony = {
  startsAt: '2026-12-26T15:30:00+07:00',
  school: 'Nguyễn Tất Thành University',
  address: '331 National Highway 1A, An Phú Đông Ward, Ho Chi Minh City',
}

const date = new Date(ceremony.startsAt)
const format = (options) => new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Ho_Chi_Minh', ...options,
}).format(date)

export const schedule = {
  date: format({ day: '2-digit', month: '2-digit', year: 'numeric' }),
  time: format({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }),
  month: format({ month: 'long' }),
  weekday: format({ weekday: 'long' }),
  year: format({ year: 'numeric' }),
}

'use client'
import { useEffect, useState } from 'react'
import { ceremony } from '../data/graduation'

export default function Countdown() {
  const [seconds, setSeconds] = useState(null)
  useEffect(() => {
    const tick = () => setSeconds(Math.max(0, Math.floor((Date.parse(ceremony.startsAt) - Date.now()) / 1000)))
    tick()
    const timer = setInterval(tick, 1000)
    return () => clearInterval(timer)
  }, [])
  return <div className="countdown"><h3>{seconds === 0 ? 'It’s graduation time!' : 'Until the ceremony'}</h3>
    <div className="digits">{[[86400, null, 'days'], [3600, 24, 'hours'], [60, 60, 'minutes'], [1, 60, 'seconds']].map(([size, modulo, label]) => {
      const count = Math.floor(seconds / size)
      return <div key={label}><b>{seconds === null ? '––' : String(modulo ? count % modulo : count).padStart(2, '0')}</b><small>{label}</small></div>
    })}</div></div>
}

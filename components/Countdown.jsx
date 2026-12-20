'use client'
import { useEffect, useState } from 'react'
import { ceremony } from '../data/graduation'

export default function Countdown() {
  const [seconds, setSeconds] = useState(null)
  useEffect(() => {
    const update = () => setSeconds(Math.max(0, Math.floor((Date.parse(ceremony.startsAt) - Date.now()) / 1000)))
    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [])
  return <div className="countdown">
    <h3>{seconds === 0 ? 'Đến giờ dự lễ tốt nghiệp rồi!' : 'Đếm ngược đến buổi lễ'}</h3>
    <div className="digits">{[[86400, null, 'ngày'], [3600, 24, 'giờ'], [60, 60, 'phút'], [1, 60, 'giây']].map(([size, modulo, label]) => {
      const count = Math.floor(seconds / size)
      return <div key={label}><b>{seconds === null ? '––' : String(modulo ? count % modulo : count).padStart(2, '0')}</b><small>{label}</small></div>
    })}</div>
  </div>
}
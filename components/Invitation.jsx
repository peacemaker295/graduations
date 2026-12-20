'use client'
import { useEffect, useState } from 'react'
import { graduate, schedule } from '../data/graduation'

export default function Invitation({ children, guestName, onOpen }) {
  const [phase, setPhase] = useState('closed')
  useEffect(() => {
    if (phase === 'opening') {
      onOpen?.()
      const timer = setTimeout(() => setPhase('revealing'), 1150)
      return () => clearTimeout(timer)
    }
    if (phase === 'revealing') {
      const timer = setTimeout(() => setPhase('inside'), 800)
      return () => clearTimeout(timer)
    }
    if (phase === 'inside') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('hero-title')?.focus({ preventScroll: true })
    }
  }, [phase, onOpen])
  function openLetter() {
    if (phase !== 'closed') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) onOpen?.()
    setPhase(reduced ? 'inside' : 'opening')
  }
  const showDetails = phase === 'revealing' || phase === 'inside'
  return <>
    {phase !== 'inside' && <main className={'cover' + (phase === 'revealing' ? ' cover-exit' : '')} inert={phase === 'revealing'}>
      <div className="cover-frame">
        <p className="folio"><span>Thiệp mời tốt nghiệp</span><span>Niên khóa {schedule.year}</span></p>
        <div className="opening-content">
          <h1>Một lời mời <em>dành cho {guestName || 'bạn'}.</em></h1>
          <p className="byline">Từ {graduate.name}</p>
          <button type="button" className={'envelope-scene' + (phase !== 'closed' ? ' opened' : '')} onClick={openLetter} aria-label="Mở thiệp mời tốt nghiệp">
            <span className="envelope" aria-hidden="true"><span className="insert"><span>THƯ MỜI</span><i>{graduate.name}</i></span><span className="pocket"/><span className="flap"/><span className="wax">PT</span><small className="postal">SÀI GÒN · VIỆT NAM</small></span>
            <span className="handnote">{phase !== 'closed' ? 'Đang mở thiệp…' : 'Chạm vào dấu sáp để mở thiệp'}</span>
          </button>
        </div>
        <div className="folio bottom"><span>Thành phố Hồ Chí Minh</span><span>{schedule.date.replaceAll('/', ' · ')}</span></div>
      </div>
    </main>}
    {showDetails && <div className="invitation-details" inert={phase === 'revealing'}>{children}</div>}
  </>
}

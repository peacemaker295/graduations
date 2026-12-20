'use client'
import { useEffect, useRef, useState } from 'react'

export default function BackgroundMusic({ enabled }) {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [blocked, setBlocked] = useState(false)
  useEffect(() => {
    if (!enabled || !audio.current) return
    audio.current.play().then(() => setBlocked(false)).catch(() => setBlocked(true))
  }, [enabled])
  async function toggle() {
    if (!audio.current) return
    if (audio.current.paused) {
      try { await audio.current.play(); setBlocked(false) } catch { setBlocked(true) }
    } else audio.current.pause()
  }
  return <>
    <audio ref={audio} src="/background-music.mp3" loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}/>
    {enabled && <button type="button" className="music-control" onClick={toggle} aria-label={playing ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}><span aria-hidden="true">♫</span> {blocked ? 'Chạm để bật nhạc' : playing ? 'Đang phát nhạc' : 'Phát nhạc nền'}</button>}
  </>
}
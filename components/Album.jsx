'use client'
import { useRef, useState } from 'react'
import { photos } from '../data/photos'
import PhotoSlot from './PhotoSlot'

export default function Album() {
  const dialog = useRef(null)
  const [current, setCurrent] = useState(0)
  const show = index => { setCurrent(index); dialog.current.showModal() }
  return <section id="album" className="section">
    <p className="kicker">02 / Album</p>
    <h2>Những tấm hình <em>để dành.</em></h2>
    <div className="gallery">{photos.map((photo, index) => <button key={photo.id} onClick={() => show(index)} aria-label={'Xem ảnh: ' + photo.caption}>
      <PhotoSlot photo={photo}/><span className="gallery-caption">{photo.caption}</span>
    </button>)}</div>
    <dialog ref={dialog} aria-label="Xem ảnh lớn">
      <PhotoSlot photo={photos[current]}/>
      <div className="viewer">
        <button aria-label="Ảnh trước" onClick={() => setCurrent((current + photos.length - 1) % photos.length)}>←</button>
        <span>{photos[current].caption}</span>
        <button aria-label="Ảnh tiếp" onClick={() => setCurrent((current + 1) % photos.length)}>→</button>
        <button onClick={() => dialog.current.close()}>Đóng</button>
      </div>
    </dialog>
  </section>
}

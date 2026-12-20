'use client'
import { useRef, useState } from 'react'
import { photos } from '../data/photos'
import PhotoSlot from './PhotoSlot'

export default function Album() {
  const dialog = useRef(null)
  const [current, setCurrent] = useState(0)
  const show = i => { setCurrent(i); dialog.current.showModal() }
  return <section id="album" className="section"><p className="kicker">03 / Album</p><h2>A few photos <em>to keep.</em></h2>
    <div className="gallery">{photos.map((photo, i) => <button key={photo.id} onClick={() => show(i)} aria-label={'View ' + (photo.src ? 'photo' : 'placeholder') + ': ' + photo.caption}><PhotoSlot photo={photo}/>{photo.src && <span className="gallery-caption">{photo.caption}</span>}</button>)}</div>
    <dialog ref={dialog} aria-label="Photo viewer"><PhotoSlot photo={photos[current]}/><div className="viewer"><button aria-label="Previous photo" onClick={() => setCurrent((current + photos.length - 1) % photos.length)}>←</button><span>{photos[current].caption}</span><button aria-label="Next photo" onClick={() => setCurrent((current + 1) % photos.length)}>→</button><button onClick={() => dialog.current.close()}>Close</button></div></dialog></section>
}

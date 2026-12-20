export default function PhotoSlot({ photo, priority = false }) {
  if (photo.src) {
    return <img src={photo.src} alt={photo.caption} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />
  }
  return <span className="photo-placeholder">
    <small>Placeholder</small>
    <strong>{photo.caption}</strong>
  </span>
}

import { useState } from 'react'
import { coverFor } from '../utils'

// Decorative cover image (the card title next to it already describes the content).
// If the file is missing, a plain colour block is shown instead of a broken-image icon.
export default function CoverImage({ item, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className={`bg-slate-200 ${className}`} aria-hidden="true" />
  return (
    <img src={coverFor(item)} alt="" loading="lazy" onError={() => setFailed(true)}
      className={`block w-full object-cover ${className}`} />
  )
}

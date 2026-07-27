import { useState } from 'react'

/**
 * Progressive food photography: blurred placeholder until the photo decodes and
 * a warm gradient fallback if the asset is missing.
 */
export default function FoodImage({ src, alt, className = '', imgClassName = '', loading = 'lazy' }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-brand-100 to-brand-300 ${className}`}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-all duration-700 ${loaded ? 'scale-100 blur-0 opacity-100' : 'scale-105 blur-md opacity-0'} ${imgClassName}`}
        />
      )}
      {failed && (
        <div className="grid h-full w-full place-items-center text-4xl" aria-hidden="true">
          🍛
        </div>
      )}
    </div>
  )
}

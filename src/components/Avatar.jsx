import React from 'react'

const Avatar = ({ 
  src, 
  alt, 
  size = 'md',
  className = '',
  fallback 
}) => {
  const sizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl'
  }

  const sizeClasses = sizes[size]

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`${sizeClasses} rounded-full object-cover ${className}`}
      />
    )
  }

  return (
    <div className={`${sizeClasses} rounded-full bg-primary flex items-center justify-center font-medium text-text-primary ${className}`}>
      {fallback || alt?.charAt(0)?.toUpperCase() || '?'}
    </div>
  )
}

export default Avatar
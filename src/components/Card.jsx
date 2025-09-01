import React from 'react'

const Card = ({ 
  children, 
  variant = 'default', 
  className = '',
  onClick,
  ...props 
}) => {
  const baseClasses = 'bg-surface rounded-lg shadow-card transition-base'
  
  const variants = {
    default: 'hover:bg-opacity-80',
    highlighted: 'ring-2 ring-accent'
  }

  const classes = `${baseClasses} ${variants[variant]} ${onClick ? 'cursor-pointer' : ''} ${className}`

  return (
    <div
      className={classes}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
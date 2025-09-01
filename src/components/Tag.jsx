import React from 'react'

const Tag = ({ 
  children, 
  variant = 'skill',
  className = '' 
}) => {
  const variants = {
    skill: 'bg-accent bg-opacity-20 text-accent',
    location: 'bg-primary text-text-secondary'
  }

  const classes = `inline-flex items-center px-2 py-1 rounded-sm text-xs font-medium ${variants[variant]} ${className}`

  return (
    <span className={classes}>
      {children}
    </span>
  )
}

export default Tag
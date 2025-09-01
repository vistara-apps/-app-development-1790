import React from 'react'

const Input = ({ 
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  className = '',
  multiline = false,
  rows = 3,
  ...props 
}) => {
  const baseClasses = 'w-full px-3 py-2 bg-primary border border-surface rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-fast'

  const InputComponent = multiline ? 'textarea' : 'input'

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-text-primary mb-2">
          {label}
        </label>
      )}
      <InputComponent
        type={multiline ? undefined : type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={multiline ? rows : undefined}
        className={baseClasses}
        {...props}
      />
    </div>
  )
}

export default Input
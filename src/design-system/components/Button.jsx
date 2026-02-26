/**
 * Button — Primary (solid deep red), Secondary (outlined). Same radius, 150–200ms transition.
 */

import React from 'react'

const base = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 'var(--space-xs) var(--space-md)',
  borderRadius: 'var(--radius-md)',
  fontSize: '15px',
  fontWeight: 500,
  border: 'none',
  transition: 'var(--transition)',
}

export function Button({ variant = 'primary', children, style, ...props }) {
  const isPrimary = variant === 'primary'
  return (
    <button
      type="button"
      style={{
        ...base,
        background: isPrimary ? 'var(--color-accent)' : 'transparent',
        color: isPrimary ? 'var(--color-bg)' : 'var(--color-text)',
        border: isPrimary ? 'none' : 'var(--border-default)',
        ...style,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.opacity = '0.9'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.opacity = '1'
      }}
      {...props}
    >
      {children}
    </button>
  )
}

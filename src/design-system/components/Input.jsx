/**
 * Input — Clean borders, clear focus state. No decorative styling.
 */

import React from 'react'

export function Input({ label, error, ...props }) {
  const id = props.id || `input-${Math.random().toString(36).slice(2, 9)}`
  return (
    <div style={{ marginBottom: 'var(--space-sm)' }}>
      {label && (
        <label
          htmlFor={id}
          style={{
            display: 'block',
            marginBottom: 'var(--space-xs)',
            fontSize: '14px',
            fontWeight: 500,
            color: 'var(--color-text)',
          }}
        >
          {label}
        </label>
      )}
      <input
        id={id}
        style={{
          width: '100%',
          padding: 'var(--space-xs) var(--space-sm)',
          border: 'var(--border-default)',
          borderRadius: 'var(--radius-md)',
          background: 'var(--color-bg)',
          color: 'var(--color-text)',
          transition: 'var(--transition)',
        }}
        onFocus={(e) => {
          e.currentTarget.style.border = 'var(--border-focus)'
          e.currentTarget.style.outline = 'none'
        }}
        onBlur={(e) => {
          e.currentTarget.style.border = 'var(--border-default)'
        }}
        {...props}
      />
      {error && (
        <p
          style={{
            margin: 'var(--space-xs) 0 0',
            fontSize: '14px',
            color: 'var(--color-accent)',
          }}
        >
          {error}
        </p>
      )}
    </div>
  )
}

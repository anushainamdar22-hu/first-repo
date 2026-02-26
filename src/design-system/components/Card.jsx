/**
 * Card — Subtle border, no drop shadow, predictable spacing
 */

import React from 'react'

export function Card({ children, style = {} }) {
  return (
    <div
      style={{
        padding: 'var(--space-md)',
        border: 'var(--border-default)',
        borderRadius: 'var(--radius-md)',
        background: 'var(--color-bg)',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

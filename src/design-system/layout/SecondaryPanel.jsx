/**
 * Secondary Panel — 30% width, step explanation, copyable prompt, buttons
 */

import React from 'react'

export function SecondaryPanel({ children }) {
  return (
    <aside
      style={{
        flex: '0 0 30%',
        maxWidth: '400px',
        padding: 'var(--space-lg)',
        borderLeft: 'var(--border-default)',
        background: 'var(--color-bg)',
        overflow: 'auto',
      }}
    >
      {children}
    </aside>
  )
}

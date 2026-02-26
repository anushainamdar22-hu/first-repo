/**
 * Primary Workspace — 70% width, clean cards, predictable components
 */

import React from 'react'

export function PrimaryWorkspace({ children }) {
  return (
    <main
      style={{
        flex: '1 1 70%',
        minWidth: 0,
        padding: 'var(--space-lg)',
        overflow: 'auto',
      }}
    >
      {children}
    </main>
  )
}

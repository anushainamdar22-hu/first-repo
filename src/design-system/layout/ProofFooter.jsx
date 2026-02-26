/**
 * Proof Footer — Checklist: UI Built, Logic Working, Test Passed, Deployed
 */

import React from 'react'

const defaultItems = [
  { id: 'ui', label: 'UI Built', checked: false },
  { id: 'logic', label: 'Logic Working', checked: false },
  { id: 'test', label: 'Test Passed', checked: false },
  { id: 'deployed', label: 'Deployed', checked: false },
]

export function ProofFooter({ items = defaultItems }) {
  return (
    <footer
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-md)',
        padding: 'var(--space-sm) var(--space-lg)',
        borderTop: 'var(--border-default)',
        background: 'var(--color-bg)',
        fontSize: '14px',
        color: 'var(--color-text)',
        opacity: 0.9,
      }}
    >
      {items.map(({ id, label, checked }) => (
        <span
          key={id}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-xs)',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              width: '18px',
              height: '18px',
              border: 'var(--border-default)',
              borderRadius: 'var(--radius-sm)',
              alignItems: 'center',
              justifyContent: 'center',
              background: checked ? 'var(--color-success)' : 'transparent',
              color: checked ? 'var(--color-bg)' : 'transparent',
              fontSize: '12px',
            }}
          >
            {checked ? '✓' : ''}
          </span>
          {label}
        </span>
      ))}
    </footer>
  )
}

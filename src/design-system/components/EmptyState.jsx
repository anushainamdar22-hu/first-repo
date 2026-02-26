/**
 * EmptyState — Guide next action, never leave blank screens
 */

import React from 'react'
import { Button } from './Button'

export function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div
      style={{
        padding: 'var(--space-xl)',
        textAlign: 'center',
        maxWidth: 'var(--max-text-width)',
        margin: '0 auto',
      }}
    >
      <h3 style={{ marginBottom: 'var(--space-sm)' }}>{title}</h3>
      <p style={{ marginBottom: 'var(--space-md)', opacity: 0.85 }}>{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

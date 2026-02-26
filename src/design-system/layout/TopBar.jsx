/**
 * Top Bar — App name (left), Progress (center), Status badge (right)
 */

import React from 'react'

const statusVariant = {
  'Not Started': { color: 'var(--color-text)', bg: 'rgba(17, 17, 17, 0.08)' },
  'In Progress': { color: 'var(--color-warning)', bg: 'rgba(154, 123, 46, 0.15)' },
  'Shipped': { color: 'var(--color-success)', bg: 'rgba(90, 107, 82, 0.15)' },
}

export function TopBar({ step = 1, totalSteps = 4, status = 'Not Started' }) {
  const variant = statusVariant[status] || statusVariant['Not Started']

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 'var(--space-sm) var(--space-lg)',
        borderBottom: 'var(--border-default)',
        background: 'var(--color-bg)',
        minHeight: '56px',
      }}
    >
      <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.125rem' }}>
        Job Notification App
      </div>
      <div
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '14px',
          color: 'var(--color-text)',
          opacity: 0.8,
        }}
      >
        Step {step} / {totalSteps}
      </div>
      <span
        style={{
          display: 'inline-block',
          padding: 'var(--space-xs) var(--space-sm)',
          borderRadius: 'var(--radius-md)',
          fontSize: '14px',
          fontWeight: 500,
          color: variant.color,
          background: variant.bg,
        }}
      >
        {status}
      </span>
    </header>
  )
}

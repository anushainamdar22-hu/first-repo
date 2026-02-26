/**
 * Context Header — Large serif headline, one-line subtext, clear purpose
 */

import React from 'react'

export function ContextHeader({ headline, subtext }) {
  return (
    <div
      style={{
        padding: 'var(--space-lg) var(--space-lg) var(--space-md)',
        borderBottom: 'var(--border-default)',
        background: 'var(--color-bg)',
      }}
    >
      <h1 style={{ marginBottom: 'var(--space-xs)' }}>{headline}</h1>
      {subtext && (
        <p
          style={{
            margin: 0,
            fontSize: 'var(--text-body)',
            color: 'var(--color-text)',
            opacity: 0.85,
          }}
        >
          {subtext}
        </p>
      )}
    </div>
  )
}

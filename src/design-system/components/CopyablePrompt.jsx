/**
 * CopyablePrompt — For secondary panel. Monospace, copy button, subtle border.
 */

import React from 'react'
import { Button } from './Button'

export function CopyablePrompt({ value, label = 'Prompt' }) {
  const [copied, setCopied] = React.useState(false)

  const copy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    }
  }

  return (
    <div style={{ marginTop: 'var(--space-sm)' }}>
      {label && (
        <div
          style={{
            fontSize: '14px',
            fontWeight: 500,
            marginBottom: 'var(--space-xs)',
            color: 'var(--color-text)',
          }}
        >
          {label}
        </div>
      )}
      <div
        style={{
          position: 'relative',
          padding: 'var(--space-sm)',
          paddingRight: '80px',
          border: 'var(--border-default)',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(17, 17, 17, 0.03)',
          fontFamily: 'ui-monospace, monospace',
          fontSize: '13px',
          lineHeight: 1.5,
          color: 'var(--color-text)',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
        }}
      >
        {value}
        <Button
          variant="secondary"
          onClick={copy}
          style={{
            position: 'absolute',
            top: 'var(--space-xs)',
            right: 'var(--space-xs)',
          }}
        >
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
    </div>
  )
}

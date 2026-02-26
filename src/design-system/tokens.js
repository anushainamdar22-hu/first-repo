/**
 * Design System Tokens — Job Notification App
 * Calm, intentional, coherent. Max 4 colors. No gradients, glass, or neon.
 */

export const colors = {
  background: '#F7F6F3',
  text: '#111111',
  accent: '#8B0000',
  success: '#5a6b52',
  warning: '#9a7b2e',
}

export const spacing = {
  xs: '8px',
  sm: '16px',
  md: '24px',
  lg: '40px',
  xl: '64px',
}

export const typography = {
  fontSerif: '"Libre Baskerville", Georgia, serif',
  fontSans: '"Source Sans 3", -apple-system, BlinkMacSystemFont, sans-serif',
  bodySize: '17px',
  bodyLineHeight: 1.65,
  headingLineHeight: 1.4,
  maxTextWidth: '720px',
  sizes: {
    h1: '2.25rem',
    h2: '1.75rem',
    h3: '1.25rem',
    body: '17px',
    small: '14px',
  },
}

export const radius = {
  sm: '4px',
  md: '6px',
  lg: '8px',
}

export const transition = {
  duration: '180ms',
  easing: 'ease-in-out',
}

export const border = {
  default: `1px solid rgba(17, 17, 17, 0.12)`,
  focus: `2px solid ${colors.accent}`,
}

export const statusLabels = {
  notStarted: 'Not Started',
  inProgress: 'In Progress',
  shipped: 'Shipped',
}

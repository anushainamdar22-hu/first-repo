import React from 'react'
import {
  Layout,
  Card,
  Button,
  Input,
  CopyablePrompt,
  EmptyState,
  ErrorMessage,
} from './design-system'

export default function App() {
  return (
    <Layout
      step={1}
      totalSteps={4}
      status="In Progress"
      headline="Design system foundation"
      subtext="Layout, components, and tokens. No product features yet."
      primaryContent={
        <>
          <Card style={{ marginBottom: 'var(--space-md)' }}>
            <h3 style={{ marginTop: 0 }}>Primary workspace</h3>
            <p style={{ marginBottom: 'var(--space-sm)' }}>
              Clean cards with subtle borders. Predictable spacing: 8px, 16px, 24px, 40px, 64px only.
            </p>
            <Button variant="primary" style={{ marginRight: 'var(--space-xs)' }}>
              Primary action
            </Button>
            <Button variant="secondary">Secondary</Button>
          </Card>
          <Card style={{ marginBottom: 'var(--space-md)' }}>
            <h3 style={{ marginTop: 0 }}>Form elements</h3>
            <Input label="Label" placeholder="Clean border, clear focus" />
          </Card>
          <Card style={{ marginBottom: 'var(--space-md)' }}>
            <h3 style={{ marginTop: 0 }}>Error state</h3>
            <ErrorMessage
              title="Connection failed"
              message="Check your network and try again. If it persists, we'll save your progress locally."
              action={<Button variant="secondary">Retry</Button>}
            />
          </Card>
          <Card>
            <h3 style={{ marginTop: 0 }}>Empty state</h3>
            <EmptyState
              title="No items yet"
              description="Add your first item to get started."
              actionLabel="Add item"
              onAction={() => {}}
            />
          </Card>
        </>
      }
      secondaryContent={
        <>
          <h3 style={{ marginTop: 0, fontSize: '1rem' }}>Step explanation</h3>
          <p style={{ fontSize: '15px', marginBottom: 0 }}>
            Use this panel for step context, copyable prompts, and consistent actions.
          </p>
          <CopyablePrompt
            label="Copyable prompt"
            value="Example prompt text. User can copy with one click."
          />
          <div style={{ marginTop: 'var(--space-md)' }}>
            <Button variant="primary" style={{ marginRight: 'var(--space-xs)' }}>
              Continue
            </Button>
            <Button variant="secondary">Back</Button>
          </div>
        </>
      }
      proofItems={[
        { id: 'ui', label: 'UI Built', checked: true },
        { id: 'logic', label: 'Logic Working', checked: false },
        { id: 'test', label: 'Test Passed', checked: false },
        { id: 'deployed', label: 'Deployed', checked: false },
      ]}
    />
  )
}

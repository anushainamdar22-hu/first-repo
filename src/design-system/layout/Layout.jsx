/**
 * Layout — Top Bar → Context Header → (Primary Workspace + Secondary Panel) → Proof Footer
 */

import React from 'react'
import { TopBar } from './TopBar'
import { ContextHeader } from './ContextHeader'
import { PrimaryWorkspace } from './PrimaryWorkspace'
import { SecondaryPanel } from './SecondaryPanel'
import { ProofFooter } from './ProofFooter'

export function Layout({
  step = 1,
  totalSteps = 4,
  status = 'Not Started',
  headline,
  subtext,
  primaryContent,
  secondaryContent,
  proofItems,
}) {
  return (
    <>
      <TopBar step={step} totalSteps={totalSteps} status={status} />
      {headline && <ContextHeader headline={headline} subtext={subtext} />}
      <div
        style={{
          display: 'flex',
          flex: '1 1 auto',
          minHeight: 0,
        }}
      >
        <PrimaryWorkspace>{primaryContent}</PrimaryWorkspace>
        {secondaryContent && <SecondaryPanel>{secondaryContent}</SecondaryPanel>}
      </div>
      <ProofFooter items={proofItems} />
    </>
  )
}

export { TopBar, ContextHeader, PrimaryWorkspace, SecondaryPanel, ProofFooter }

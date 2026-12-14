import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import TabPane from 'src/modules/Tab/TabPane'
import * as common from 'test/specs/commonTests'

describe('TabPane', () => {
  common.isConformant(TabPane)
  common.forwardsRef(TabPane)

  common.implementsCreateMethod(TabPane)

  common.propKeyOnlyToClassName(TabPane, 'active', { defaultValue: 'left' })
  common.propKeyOnlyToClassName(TabPane, 'loading')

  it('renders a Segment by default', () => {
    const { container } = render(<TabPane />)

    // Segment renders "ui segment", TabPane defaults it to attached="bottom"
    expect(container.firstElementChild.tagName).toBe('DIV')
    expect(container.firstElementChild).toHaveClass('ui', 'bottom', 'attached', 'segment', 'tab')
  })
})

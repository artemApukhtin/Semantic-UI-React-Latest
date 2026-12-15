import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import Container from 'src/elements/Container/Container'
import * as common from 'test/specs/commonTests'

describe('Container', () => {
  common.isConformant(Container)
  common.forwardsRef(Container)
  common.rendersChildren(Container)
  common.hasUIClassName(Container)

  common.propKeyOnlyToClassName(Container, 'text')
  common.propKeyOnlyToClassName(Container, 'fluid')

  common.implementsTextAlignProp(Container)

  it('renders a <div /> element', () => {
    const { container } = render(<Container />)

    expect(container.firstElementChild.tagName).toBe('DIV')
  })
})

import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import * as common from 'test/specs/commonTests'
import TableHeader from 'src/collections/Table/TableHeader'

describe('TableHeader', () => {
  common.isConformant(TableHeader)
  common.forwardsRef(TableHeader, { tagName: 'thead' })
  common.rendersChildren(TableHeader)

  common.propKeyOnlyToClassName(TableHeader, 'fullWidth', {
    className: 'full-width',
  })

  it('renders as a thead by default', () => {
    const { container } = render(<TableHeader />, {
      container: document.body.appendChild(document.createElement('table')),
    })

    expect(container.firstElementChild.tagName).toBe('THEAD')
  })
})

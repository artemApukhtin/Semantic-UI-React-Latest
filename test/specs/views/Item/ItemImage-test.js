import { render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'

import ItemImage from 'src/views/Item/ItemImage'
import * as common from 'test/specs/commonTests'

describe('ItemImage', () => {
  common.isConformant(ItemImage, { rendersChildren: false })
  common.forwardsRef(ItemImage, { tagName: 'img' })
  common.implementsCreateMethod(ItemImage)

  it('renders Image component', () => {
    const { container } = render(<ItemImage />)

    expect(container.firstElementChild).toHaveClass('image')
    expect(container.querySelector('.image > img')).toBeInTheDocument()
  })

  it('is wrapped without ui', () => {
    const { container } = render(<ItemImage />)
    const root = container.firstElementChild

    expect(root.tagName).toBe('DIV')
    expect(root.firstElementChild.tagName).toBe('IMG')
    expect(root).not.toHaveClass('ui')
  })

  it('has ui with size prop', () => {
    const { container } = render(<ItemImage size='small' />)

    expect(container.firstElementChild).toHaveClass('ui', 'small', 'image')
  })
})

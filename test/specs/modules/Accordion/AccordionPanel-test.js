import { fireEvent, render } from '@testing-library/react'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import AccordionContent from 'src/modules/Accordion/AccordionContent'
import AccordionPanel from 'src/modules/Accordion/AccordionPanel'
import AccordionTitle from 'src/modules/Accordion/AccordionTitle'
import * as common from 'test/specs/commonTests'

describe('AccordionPanel', () => {
  common.isConformant(AccordionPanel, { rendersChildren: false, forwardsRef: false })

  common.implementsShorthandProp(AccordionPanel, {
    assertExactMatch: false,
    autoGenerateKey: false,
    parentIsFragment: true,
    propKey: 'content',
    ShorthandComponent: AccordionContent,
    mapValueToProps: (content) => ({ content }),
  })
  common.implementsShorthandProp(AccordionPanel, {
    assertExactMatch: false,
    autoGenerateKey: false,
    parentIsFragment: true,
    propKey: 'title',
    ShorthandComponent: AccordionTitle,
    mapValueToProps: (content) => ({ content }),
  })

  describe('active', () => {
    it('should passed to children', () => {
      const { container } = render(<AccordionPanel active content='Content' title='Title' />)

      expect(container.children[0]).toHaveClass('title', 'active')
      expect(container.children[1]).toHaveClass('content', 'active')
    })
  })

  describe('index', () => {
    it('should passed to title', () => {
      const onTitleClick = vi.fn()
      const { container } = render(
        <AccordionPanel content='Content' index={5} onTitleClick={onTitleClick} title='Title' />,
      )

      fireEvent.click(container.querySelector('.title'))
      expect(onTitleClick).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining({ index: 5 }),
      )

      // "index" is not passed to content, so it must not leak to the DOM as an attribute either
      expect(container.children[0]).not.toHaveAttribute('index')
      expect(container.children[1]).not.toHaveAttribute('index')
    })
  })

  describe('onTitleClick', () => {
    it('is called with (e, titleProps) when clicked', () => {
      const onClick = vi.fn()
      const onTitleClick = vi.fn()

      const { container } = render(
        <AccordionPanel
          content='Content'
          onTitleClick={onTitleClick}
          title={{ content: 'Title', onClick }}
        />,
      )
      fireEvent.click(container.querySelector('.title'))

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining({ content: 'Title' }),
      )

      expect(onTitleClick).toHaveBeenCalledTimes(1)
      expect(onTitleClick).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining({ content: 'Title' }),
      )
    })
  })
})

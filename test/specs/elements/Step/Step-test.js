import { fireEvent, render } from '@testing-library/react'
import faker from 'faker'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'

import Step from 'src/elements/Step/Step'
import StepContent from 'src/elements/Step/StepContent'
import StepDescription from 'src/elements/Step/StepDescription'
import StepTitle from 'src/elements/Step/StepTitle'
import * as common from 'test/specs/commonTests'

describe('Step', () => {
  common.isConformant(Step)
  common.forwardsRef(Step)
  common.forwardsRef(Step, { requiredProps: { content: faker.lorem.word() } })
  common.forwardsRef(Step, { requiredProps: { content: <span /> } })
  common.hasSubcomponents(Step, [StepContent, StepDescription, StepTitle])
  common.rendersChildren(Step)

  common.implementsIconProp(Step, { autoGenerateKey: false })

  common.propKeyOnlyToClassName(Step, 'active')
  common.propKeyOnlyToClassName(Step, 'completed')
  common.propKeyOnlyToClassName(Step, 'disabled')
  common.propKeyOnlyToClassName(Step, 'link')

  it('renders as a div by default', () => {
    const { container } = render(<Step />)

    expect(container.firstElementChild.tagName).toBe('DIV')
  })

  describe('children', () => {
    it('does not wrap children in StepContent', () => {
      const text = faker.hacker.phrase()
      const { container } = render(<Step>{text}</Step>)

      expect(container.querySelector('.content')).toBeNull()
      expect(container.firstElementChild.textContent).toBe(text)
    })
  })

  describe('description', () => {
    it('passes prop to StepContent', () => {
      const description = faker.hacker.phrase()

      const { container } = render(<Step description={description} />)

      expect(container.querySelector('.content > .description').textContent).toBe(description)
    })
  })

  describe('href', () => {
    it('renders as `a` when defined', () => {
      const url = faker.internet.url()
      const { container } = render(<Step href={url} />)

      expect(container.firstElementChild.tagName).toBe('A')
      expect(container.firstElementChild).toHaveAttribute('href', url)
    })
  })

  describe('onClick', () => {
    it('is called with (e, data) when clicked', () => {
      const onClick = vi.fn()

      const { container } = render(<Step onClick={onClick} />)

      fireEvent.click(container.firstElementChild)

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'click' }),
        expect.objectContaining({ onClick }),
      )
    })

    it('is not called when is disabled', () => {
      const onClick = vi.fn()

      const { container } = render(<Step disabled onClick={onClick} />)

      fireEvent.click(container.firstElementChild)
      expect(onClick).not.toHaveBeenCalled()
    })

    it('renders as `a` when defined', () => {
      const { container } = render(<Step onClick={() => null} />)

      expect(container.firstElementChild.tagName).toBe('A')
    })
  })

  describe('title', () => {
    it('passes prop to StepContent', () => {
      const title = faker.hacker.phrase()

      const { container } = render(<Step title={title} />)

      expect(container.querySelector('.content > .title').textContent).toBe(title)
    })
  })
})

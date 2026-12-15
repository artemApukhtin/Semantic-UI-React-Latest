import { render } from '@testing-library/react'
import faker from 'faker'
import _ from 'lodash'
import React from 'react'
import { describe, expect, it } from 'vitest'

import FeedEvent from 'src/views/Feed/FeedEvent'
import FeedLabel from 'src/views/Feed/FeedLabel'
import * as common from 'test/specs/commonTests'

describe('FeedEvent', () => {
  common.isConformant(FeedEvent)
  common.forwardsRef(FeedEvent)
  common.rendersChildren(FeedEvent, {
    rendersContent: false,
  })

  common.implementsShorthandProp(FeedEvent, {
    autoGenerateKey: false,
    propKey: 'icon',
    ShorthandComponent: FeedLabel,
    mapValueToProps: (val) => ({ icon: val }),
  })
  common.implementsShorthandProp(FeedEvent, {
    autoGenerateKey: false,
    propKey: 'image',
    ShorthandComponent: FeedLabel,
    mapValueToProps: (val) => ({ image: val }),
  })

  describe('content props', () => {
    it('renders <FeedContent> with extraImages prop', () => {
      // Heads up! "faker.image.imageUrl()" returns the same URL on every call, URLs are used as keys
      const images = _.times(3, (i) => `${faker.image.imageUrl()}?i=${i}`)
      const { container } = render(<FeedEvent extraImages={images} />)

      expect(container.querySelector('.event > .content')).toBeInTheDocument()
      expect(container.querySelectorAll('.event > .content img')).toHaveLength(3)
    })

    it('renders <FeedContent> with other content props', () => {
      const contentProps = ['content', 'date', 'extraText', 'meta', 'summary']

      contentProps.forEach((propKey) => {
        const props = { [propKey]: faker.hacker.phrase() }
        const { container, unmount } = render(<FeedEvent {...props} />)

        expect(container.querySelector('.event > .content')).toBeInTheDocument()
        unmount()
      })
    })
  })
})

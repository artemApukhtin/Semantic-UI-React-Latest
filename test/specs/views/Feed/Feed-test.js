import { render } from '@testing-library/react'
import faker from 'faker'
import _ from 'lodash'
import React from 'react'
import { describe, expect, it } from 'vitest'

import { SUI } from 'src/lib'
import Feed from 'src/views/Feed/Feed'
import * as common from 'test/specs/commonTests'

describe('Feed', () => {
  common.isConformant(Feed)
  common.forwardsRef(Feed)
  common.forwardsRef(Feed, { requiredProps: { children: <span /> } })
  common.hasUIClassName(Feed)
  common.rendersChildren(Feed, {
    rendersContent: false,
  })

  common.propValueOnlyToClassName(
    Feed,
    'size',
    _.without(SUI.SIZES, 'mini', 'tiny', 'medium', 'big', 'huge', 'massive'),
  )

  describe('events prop', () => {
    it('renders <FeedEvent>', () => {
      const events = _.times(3, () => ({ summary: faker.hacker.phrase() }))

      const { container } = render(<Feed events={events} />)
      const eventNodes = container.querySelectorAll('.feed > .event')

      expect(eventNodes).toHaveLength(3)
      eventNodes.forEach((node, index) => {
        expect(node).toHaveTextContent(events[index].summary)
      })
    })
  })
})

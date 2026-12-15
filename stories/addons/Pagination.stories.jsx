import { useState } from 'react'
import { Pagination, PaginationItem } from 'semantic-ui-react'

export default {
  title: 'Addons/Pagination',
  component: Pagination,
  args: { defaultActivePage: 5, totalPages: 10 },
  argTypes: {
    boundaryRange: { control: { type: 'number', min: 0 } },
    siblingRange: { control: { type: 'number', min: 0 } },
    totalPages: { control: { type: 'number', min: 1 } },
  },
}

export const Default = {}

export const Controlled = {
  render: (args) => {
    const [activePage, setActivePage] = useState(1)

    return (
      <>
        <Pagination
          {...args}
          defaultActivePage={undefined}
          activePage={activePage}
          onPageChange={(e, data) => setActivePage(data.activePage)}
        />
        <p>Active page: {activePage}</p>
      </>
    )
  },
}

export const Inverted = {
  args: { inverted: true },
  decorators: [
    (Story) => (
      <div style={{ background: '#1b1c1d', padding: 16 }}>
        <Story />
      </div>
    ),
  ],
}

export const Secondary = { args: { secondary: true, pointing: true } }

export const Borderless = { args: { borderless: true } }

export const Compact = { args: { totalPages: 3, boundaryRange: 0, siblingRange: 0 } }

export const NoEllipsis = { args: { ellipsisItem: null } }

export const NoControls = {
  args: { firstItem: null, lastItem: null, prevItem: null, nextItem: null },
}

export const CustomIcons = {
  args: {
    firstItem: { content: '«' },
    lastItem: { content: '»' },
    prevItem: { content: '‹' },
    nextItem: { content: '›' },
  },
}

export const Item = {
  render: () => (
    <div className='ui pagination menu'>
      <PaginationItem value={1} content='1' type='pageItem' active />
      <PaginationItem value={2} content='2' type='pageItem' />
    </div>
  ),
}

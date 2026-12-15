import { Tab, TabPane } from 'semantic-ui-react'

export default {
  title: 'Modules/Tab',
  component: Tab,
}

const panes = [
  { menuItem: 'Tab 1', render: () => <TabPane>Tab 1 Content</TabPane> },
  { menuItem: 'Tab 2', render: () => <TabPane>Tab 2 Content</TabPane> },
  { menuItem: 'Tab 3', render: () => <TabPane>Tab 3 Content</TabPane> },
]

export const Default = { args: { panes } }

export const Secondary = { args: { panes, menu: { secondary: true, pointing: true } } }

export const Text = { args: { panes, menu: { text: true } } }

export const Vertical = {
  args: {
    panes,
    menu: { fluid: true, vertical: true, tabular: true },
    grid: { paneWidth: 12, tabWidth: 4 },
  },
}

export const Right = {
  args: {
    panes,
    menu: { fluid: true, vertical: true, tabular: 'right' },
    menuPosition: 'right',
  },
}

export const Attached = { args: { panes, menu: { attached: false, tabular: false } } }

export const WithoutRenderOverride = {
  args: {
    panes: [
      { menuItem: 'Tab 1', pane: { key: 'tab1', content: 'Tab 1 content' } },
      { menuItem: 'Tab 2', pane: { key: 'tab2', content: 'Tab 2 content' } },
    ],
    renderActiveOnly: false,
  },
}

export const DefaultActiveIndex = { args: { panes, defaultActiveIndex: 1 } }

export const Pane = {
  render: () => <TabPane>Standalone pane content</TabPane>,
}

export const LoadingPane = {
  render: () => <TabPane loading>Loading pane content</TabPane>,
}

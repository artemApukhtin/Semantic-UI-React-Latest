import { Flag } from 'semantic-ui-react'

export default {
  title: 'Elements/Flag',
  component: Flag,
  args: { name: 'us' },
}

export const Default = {}

export const Collection = {
  render: () => (
    <>
      {['us', 'gb', 'de', 'fr', 'es', 'it', 'jp', 'br', 'ca', 'au'].map((name) => (
        <Flag key={name} name={name} />
      ))}
    </>
  ),
}

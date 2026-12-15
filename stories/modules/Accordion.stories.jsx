import { useState } from 'react'
import {
  Accordion,
  AccordionAccordion,
  AccordionContent,
  AccordionPanel,
  AccordionTitle,
  Icon,
} from 'semantic-ui-react'

export default {
  title: 'Modules/Accordion',
  component: Accordion,
}

const Controlled = (props) => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <Accordion {...props}>
      {['What is a dog?', 'What kinds of dogs are there?', 'How do you acquire a dog?'].map(
        (title, index) => (
          <div key={title}>
            <AccordionTitle
              active={activeIndex === index}
              index={index}
              onClick={(e, data) => setActiveIndex(activeIndex === data.index ? -1 : data.index)}
            >
              <Icon name='dropdown' />
              {title}
            </AccordionTitle>
            <AccordionContent active={activeIndex === index}>
              <p>A dog is a domesticated descendant of the wolf.</p>
            </AccordionContent>
          </div>
        ),
      )}
    </Accordion>
  )
}

export const Default = {
  render: (args) => <Controlled {...args} />,
}

export const Styled = { ...Default, args: { styled: true } }

export const Fluid = { ...Default, args: { fluid: true, styled: true } }

export const Inverted = { ...Default, args: { inverted: true } }

export const FromPanels = {
  render: () => (
    <Accordion
      defaultActiveIndex={0}
      panels={[
        { key: 'a', title: 'What is a dog?', content: 'A dog is a type of domesticated animal.' },
        { key: 'b', title: 'What kinds of dogs are there?', content: ['There are many breeds.'] },
      ]}
    />
  ),
}

export const Exclusive = {
  render: () => (
    <Accordion
      exclusive={false}
      defaultActiveIndex={[0, 1]}
      panels={[
        { key: 'a', title: 'Panel A', content: 'Content A' },
        { key: 'b', title: 'Panel B', content: 'Content B' },
      ]}
    />
  ),
}

export const Nested = {
  render: () => (
    <Accordion
      styled
      panels={[
        {
          key: 'level-1',
          title: 'Level 1',
          content: {
            content: (
              <AccordionAccordion
                panels={[{ key: 'level-2', title: 'Level 2', content: 'Nested content' }]}
              />
            ),
          },
        },
      ]}
    />
  ),
}

export const WithPanel = {
  render: () => (
    <Accordion>
      <AccordionPanel title='Panel title' content='Panel content' index={0} active />
    </Accordion>
  ),
}

import {
  Feed,
  FeedContent,
  FeedDate,
  FeedEvent,
  FeedExtra,
  FeedLabel,
  FeedLike,
  FeedMeta,
  FeedSummary,
  FeedUser,
  Icon,
} from 'semantic-ui-react'

import { imageSrc } from '../assets'

export default {
  title: 'Views/Feed',
  component: Feed,
  argTypes: {
    size: { control: 'select', options: [undefined, 'small', 'large'] },
  },
}

export const Default = {
  render: (args) => (
    <Feed {...args}>
      <FeedEvent>
        <FeedLabel image={imageSrc} />
        <FeedContent>
          <FeedSummary>
            <FeedUser>Elliot Fu</FeedUser> added you as a friend
            <FeedDate>1 Hour Ago</FeedDate>
          </FeedSummary>
          <FeedMeta>
            <FeedLike>
              <Icon name='like' />4 Likes
            </FeedLike>
          </FeedMeta>
        </FeedContent>
      </FeedEvent>
      <FeedEvent>
        <FeedLabel icon='pencil' />
        <FeedContent>
          <FeedDate content='3 days ago' />
          <FeedSummary content='You added Jenny Hess to your coworker group.' />
          <FeedExtra text>Ours is a life of constant reruns.</FeedExtra>
        </FeedContent>
      </FeedEvent>
    </Feed>
  ),
}

export const Small = { ...Default, args: { size: 'small' } }

export const Large = { ...Default, args: { size: 'large' } }

export const FromEvents = {
  render: () => (
    <Feed
      events={[
        {
          date: '1 Hour Ago',
          image: imageSrc,
          meta: '4 Likes',
          summary: 'Elliot Fu added you as a friend',
        },
        {
          date: '4 days ago',
          image: imageSrc,
          meta: '1 Like',
          summary: 'Helen Troy added 2 new illustrations',
          extraImages: [imageSrc, `${imageSrc}#second`],
        },
      ]}
    />
  ),
}

export const WithExtraImages = {
  render: () => (
    <Feed>
      <FeedEvent>
        <FeedLabel image={imageSrc} />
        <FeedContent>
          <FeedSummary>
            <FeedUser>Helen Troy</FeedUser> added 2 photos
          </FeedSummary>
          <FeedExtra images>
            <a href='#a'>
              <img src={imageSrc} alt='first' />
            </a>
            <a href='#b'>
              <img src={imageSrc} alt='second' />
            </a>
          </FeedExtra>
        </FeedContent>
      </FeedEvent>
    </Feed>
  ),
}

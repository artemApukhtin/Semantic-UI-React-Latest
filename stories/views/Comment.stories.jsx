import {
  Comment,
  CommentAction,
  CommentActions,
  CommentAuthor,
  CommentAvatar,
  CommentContent,
  CommentGroup,
  CommentMetadata,
  CommentText,
  Header,
} from 'semantic-ui-react'

import { imageSrc } from '../assets'

export default {
  title: 'Views/Comment',
  component: Comment,
}

const Example = () => (
  <Comment>
    <CommentAvatar src={imageSrc} />
    <CommentContent>
      <CommentAuthor as='a'>Matt</CommentAuthor>
      <CommentMetadata>
        <div>Today at 5:42PM</div>
      </CommentMetadata>
      <CommentText>How artistic!</CommentText>
      <CommentActions>
        <CommentAction>Reply</CommentAction>
      </CommentActions>
    </CommentContent>
  </Comment>
)

export const Default = { render: () => <Example /> }

export const Group = {
  render: () => (
    <CommentGroup>
      <Header as='h3' dividing>
        Comments
      </Header>
      <Example />
      <Comment>
        <CommentAvatar src={imageSrc} />
        <CommentContent>
          <CommentAuthor as='a'>Elliot Fu</CommentAuthor>
          <CommentMetadata>
            <div>Yesterday at 12:30AM</div>
          </CommentMetadata>
          <CommentText>
            <p>This has been very useful for my research. Thanks as well!</p>
          </CommentText>
          <CommentActions>
            <CommentAction>Reply</CommentAction>
          </CommentActions>
        </CommentContent>
        <CommentGroup>
          <Example />
        </CommentGroup>
      </Comment>
    </CommentGroup>
  ),
}

export const Threaded = {
  render: () => (
    <CommentGroup threaded>
      <Comment>
        <CommentAvatar src={imageSrc} />
        <CommentContent>
          <CommentAuthor as='a'>Matt</CommentAuthor>
          <CommentText>Parent comment</CommentText>
        </CommentContent>
        <CommentGroup>
          <Comment>
            <CommentAvatar src={imageSrc} />
            <CommentContent>
              <CommentAuthor as='a'>Elliot</CommentAuthor>
              <CommentText>Reply</CommentText>
            </CommentContent>
          </Comment>
        </CommentGroup>
      </Comment>
    </CommentGroup>
  ),
}

export const Minimal = {
  render: () => (
    <CommentGroup minimal>
      <Example />
    </CommentGroup>
  ),
}

export const Collapsed = {
  render: () => (
    <CommentGroup>
      <Comment collapsed>
        <CommentAvatar src={imageSrc} />
        <CommentContent>
          <CommentAuthor>Collapsed</CommentAuthor>
          <CommentText>Hidden text</CommentText>
        </CommentContent>
      </Comment>
    </CommentGroup>
  ),
}

export const Size = {
  render: () => (
    <CommentGroup size='large'>
      <Example />
    </CommentGroup>
  ),
}

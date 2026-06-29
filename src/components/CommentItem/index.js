import {formatDistanceToNow} from 'date-fns'

import './index.css'

const CommentItem = props => {
  const {item, clickdelete, likeToggle} = props
  const {name, comment, isLiked, date, initialClassName, id} = item
  const like = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'
  const likeClass = isLiked ? 'like' : ''

  const clickLike = () => {
    likeToggle(id)
  }

  const deleteitem = () => {
    clickdelete(id)
  }
  return (
    <li className="item">
      <div className="profile">
        <p className={initialClassName}>{name[0]}</p>
        <p className="person-name">{name}</p>
        <p className="date">{formatDistanceToNow(date)}</p>
      </div>
      <p className="person-comment">{comment}</p>
      <div className="buttons">
        <button className="button" type="button" onClick={clickLike}>
          <img src={like} alt="like" />
          <p className={`like-name ${likeClass}`}>like</p>
        </button>
        <button
          className="button"
          type="button"
          onClick={deleteitem}
          data-testid="delete"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
          />
        </button>
      </div>
    </li>
  )
}

export default CommentItem

import {Component} from 'react'
import './index.css'
import {v4 as uuidv4} from 'uuid'
import CommentItem from '../CommentItem'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]
const initiallist = []

class Comments extends Component {
  state = {list: initiallist, name: '', comment: ''}

  addComment = event => {
    event.preventDefault()
    const {name, comment} = this.state
    if (name === '' || comment === '') return
    const initialBackgroundClassName = `initial-container ${
      initialContainerBackgroundClassNames[
        Math.ceil(
          Math.random() * initialContainerBackgroundClassNames.length - 1,
        )
      ]
    }`
    const newComment = {
      id: uuidv4(),
      name,
      comment,
      isLiked: false,
      date: new Date(),
      initialClassName: initialBackgroundClassName,
    }
    this.setState(prev => ({
      list: [...prev.list, newComment],
      name: '',
      comment: '',
    }))
  }

  changeName = event => {
    this.setState({name: event.target.value})
  }

  changeComment = event => {
    this.setState({comment: event.target.value})
  }

  clickdelete = id => {
    const {list} = this.state
    const filtered = list.filter(each => id !== each.id)
    this.setState({list: filtered})
  }

  likeToggle = id => {
    this.setState(prev => ({
      list: prev.list.map(each => {
        if (id === each.id) {
          return {...each, isLiked: !each.isLiked}
        }
        return each
      }),
    }))
  }

  render() {
    const {list, name, comment} = this.state
    return (
      <div className="container">
        <h1>Comments</h1>
        <div className="comment-container">
          <form id="text-area" type="submit" className="comment-section">
            <p>Say something about 4.0 Technologies</p>
            <input
              value={name}
              className="name"
              type="text"
              placeholder="Your Name"
              onChange={this.changeName}
            />
            <textarea
              value={comment}
              className="comment-area"
              placeholder="Your Comment"
              rows="5"
              cols="50"
              onChange={this.changeComment}
            />
            <button
              className="submit-button"
              type="button"
              onClick={this.addComment}
            >
              Add Comment
            </button>
          </form>
          <img
            className="comments-image"
            src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
            alt="comments"
          />
        </div>
        <hr />
        <p>
          <span className="count">{list.length}</span> Comments
        </p>
        <ul className="list-comments">
          {list.map(each => (
            <CommentItem
              key={each.id}
              item={each}
              likeToggle={this.likeToggle}
              clickdelete={this.clickdelete}
            />
          ))}
        </ul>
      </div>
    )
  }
}

export default Comments

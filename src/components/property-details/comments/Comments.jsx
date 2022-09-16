import { useState, useEffect } from 'react'
import CommentForm from './CommentForm'
import Comment from './Comment'
import './Comments.css'
import {
  getComments as getCommentsApi,
  createComment as createCommentApi,
  updateComment as updateCommentApi,
  deleteComment as deleteCommentApi,
} from 'services/api'
import { useAuth } from 'services/auth'

import { useComments } from './use-comments'

const Comments = ({ commentsUrl, currentUserId }) => {
  const { isLoggedIn } = useAuth()
  const { comments, add } = useComments()

  const [backendComments, setBackendComments] = useState([])
  const [activeComment, setActiveComment] = useState(null)

  const updateComment = (text, commentId) => {
    updateCommentApi(text).then(() => {
      const updatedBackendComments = backendComments.map(backendComment => {
        if (backendComment.id === commentId) {
          return { ...backendComment, body: text }
        }
        return backendComment
      })
      setBackendComments(updatedBackendComments)
      setActiveComment(null)
    })
  }
  const deleteComment = commentId => {
    if (window.confirm('Are you sure you want to remove comment?')) {
      deleteCommentApi().then(() => {
        const updatedBackendComments = backendComments.filter(
          backendComment => backendComment.id !== commentId
        )
        setBackendComments(updatedBackendComments)
      })
    }
  }

  useEffect(() => {
    getCommentsApi().then(data => {
      setBackendComments(data)
    })
  }, [])

  return (
    <div className="comments">
      <h3 className="comments-title">Comments</h3>
      {isLoggedIn ? (
        <>
          <div className="comment-form-title">Write comment</div>
          <CommentForm submitLabel="Write" handleSubmit={add} />
        </>
      ) : null}
      <div className="comments-container">
        {comments.map(rootComment => (
          <Comment
            key={rootComment.id}
            comment={rootComment}
            replies={rootComment.sub}
            activeComment={activeComment}
            setActiveComment={setActiveComment}
            addComment={add}
            deleteComment={deleteComment}
            updateComment={updateComment}
            currentUserId={currentUserId}
            canReply={isLoggedIn}
          />
        ))}
      </div>
    </div>
  )
}

export default Comments

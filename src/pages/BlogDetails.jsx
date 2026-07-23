import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAtom } from 'jotai'
import { bookmarksAtom } from '../atoms/bookmarkAtoms.jsx'

function BlogDetails(props) {
  const { id } = useParams()
  const navigate = useNavigate()

  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [bookmarks, setBookmarks] = useAtom(bookmarksAtom)

  useEffect(() => {
    // if this is a post we made ourselves on the Create Post page,
    // it wont exist on the api, so just grab it from myPosts instead
    const localPost = props.myPosts.find((p) => p.id === id)
    if (localPost) {
      setPost(localPost)
      setLoading(false)
      return
    }

    // get the single post
    fetch('https://dummyjson.com/posts/' + id)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch post')
        }
        return res.json()
      })
      .then((data) => {
        setPost(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })

    // get the comments for this post (skip this for local posts,
    // they wont have real comments on the api)
    if (!localPost) {
      fetch('https://dummyjson.com/comments/post/' + id)
        .then((res) => res.json())
        .then((data) => {
          setComments(data.comments)
        })
    }
  }, [id])

  function handleBookmark() {
    const alreadyBookmarked = bookmarks.find((b) => b.id === post.id)
    if (!alreadyBookmarked) {
      setBookmarks((prev) => [...prev, post])
    }
  }

  return (
    <div>
      <button onClick={() => navigate('/')}>Back to Home</button>

      {loading && <p className="loading">Loading post...</p>}
      {error && <p className="error">Something went wrong: {error}</p>}

      {!loading && !error && post && (
        <div>
          <h1>{post.title}</h1>

          <div>
            {post.tags.map((tag, index) => (
              <span className="tag" key={index}>
                #{tag}
              </span>
            ))}
          </div>

          <p>{post.body}</p>

          <button className="bookmark-btn" onClick={handleBookmark}>
            Bookmark this post
          </button>

          <h2>Comments</h2>
          {comments.length === 0 && <p>No comments yet.</p>}
          {comments.map((comment) => (
            <div className="comment" key={comment.id}>
              <strong>{comment.user.username}</strong>
              <p>{comment.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default BlogDetails

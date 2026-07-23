import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import BlogCard from '../components/BlogCard.jsx'

function Home(props) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://dummyjson.com/posts?limit=10')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch')
        }
        return res.json()
      })
      .then((data) => {
        setPosts(data.posts) // the posts are inside data.posts
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <div>
      <h1>Latest Posts</h1>

      <Link to="/create">
        <button>Create New Post</button>
      </Link>

      <br />
      <br />

      {loading && <p className="loading">Loading posts...</p>}

      {error && <p className="error">Something went wrong: {error}</p>}

      {/* show the posts made on the Create Post page first */}
      {props.myPosts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}

      {!loading && !error && posts.map((post) => <BlogCard key={post.id} post={post} />)}
    </div>
  )
}

export default Home

import { useNavigate } from 'react-router-dom'

function BlogCard(props) {
  // just get the post from props
  const post = props.post
  const navigate = useNavigate()

  function goToPost() {
    navigate('/blog/' + post.id)
  }

  return (
    <div className="card" onClick={goToPost}>
      <h3>{post.title}</h3>
      <div>
        {post.tags.map((tag, index) => (
          <span className="tag" key={index}>
            #{tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export default BlogCard

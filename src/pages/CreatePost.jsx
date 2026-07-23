import { useNavigate } from 'react-router-dom'
import BlogForm from '../components/BlogForm.jsx'

function CreatePost(props) {
  const navigate = useNavigate()

  function handleNewPost(newPost) {
    // give it a fake id and empty tags so it looks like the other posts
    const postToAdd = {
      id: 'local-' + Date.now(),
      title: newPost.title,
      body: newPost.content,
      tags: [],
    }

    // send it up to App.jsx so Home can see it too
    props.onAddPost(postToAdd)

    // go back home after submitting
    navigate('/')
  }

  return (
    <div>
      <h1>Create a New Post</h1>
      <BlogForm onSubmit={handleNewPost} />
    </div>
  )
}

export default CreatePost

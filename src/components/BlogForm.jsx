import { useState } from 'react'

function BlogForm(props) {
  // basic form, just title and content
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    // title cant be empty, thats the only validation we need
    if (title.trim() === '') {
      setErrorMsg('Title cannot be empty!')
      return
    }

    setErrorMsg('')
    props.onSubmit({ title: title, content: content })

    // clear the form after submit
    setTitle('')
    setContent('')
  }

  return (
    <form onSubmit={handleSubmit}>
      {errorMsg && <p className="error">{errorMsg}</p>}

      <label>Title</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter post title"
      />

      <label>Content</label>
      <textarea
        rows="6"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your post here"
      ></textarea>

      <button type="submit">Submit Post</button>
    </form>
  )
}

export default BlogForm

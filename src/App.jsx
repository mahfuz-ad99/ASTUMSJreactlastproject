import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import BlogDetails from './pages/BlogDetails.jsx'
import CreatePost from './pages/CreatePost.jsx'
import Bookmarks from './pages/Bookmarks.jsx'

function App() {
  // moved the local posts list up here so both Home and CreatePost
  // can use it (before it was stuck inside CreatePost only, so it
  // never showed up on the Home page)
  const [myPosts, setMyPosts] = useState([])

  function addPost(newPost) {
    setMyPosts((prev) => [...prev, newPost])
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home myPosts={myPosts} />} />
          <Route path="/blog/:id" element={<BlogDetails myPosts={myPosts} />} />
          <Route path="/create" element={<CreatePost onAddPost={addPost} />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
        </Routes>
      </div>
    </div>
  )
}

export default App

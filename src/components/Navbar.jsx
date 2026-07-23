import { Link } from 'react-router-dom'

function Navbar() {
  // just the links to the 3 main pages, nothing crazy
  return (
    <div className="navbar">
      <h2>My Blog App</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/create">Create Post</Link>
        <Link to="/bookmarks">Bookmarks</Link>
      </div>
    </div>
  )
}

export default Navbar

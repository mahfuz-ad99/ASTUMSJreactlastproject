import { useAtom } from 'jotai'
import { Link } from 'react-router-dom'
import { bookmarksAtom } from '../atoms/bookmarkAtoms.jsx'

function Bookmarks() {
  const [bookmarks] = useAtom(bookmarksAtom)

  return (
    <div>
      <h1>My Bookmarks</h1>

      {bookmarks.length === 0 && <p>No bookmarks yet</p>}

      {bookmarks.map((post) => (
        <div className="card" key={post.id}>
          <Link to={'/blog/' + post.id}>
            <h3>{post.title}</h3>
          </Link>
        </div>
      ))}
    </div>
  )
}

export default Bookmarks

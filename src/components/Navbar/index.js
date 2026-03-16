import {Link, useHistory} from 'react-router-dom'
import {useState} from 'react'

const Navbar = () => {
  const [search, setSearch] = useState('')
  const history = useHistory()

  const onSearch = () => {
    if (search !== '') {
      history.push(`/search/${search}`)
    }
  }

  return (
    <div>
      <h1>movieDB</h1>

      <Link to="/top-rated">
        <button type="button">Top Rated</button>
      </Link>

      <Link to="/upcoming">
        <button type="button">Upcoming</button>
      </Link>

      {/* IMPORTANT: No Popular button → avoids duplicate heading */}

      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <button type="button" onClick={onSearch}>
        Search
      </button>
    </div>
  )
}

export default Navbar

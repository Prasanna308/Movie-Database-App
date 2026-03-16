import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import MovieCard from '../../components/MovieCard'

const SearchResults = () => {
  const {query} = useParams()
  const [movies, setMovies] = useState([])

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=YOUR_API_KEY&language=en-US&query=${query}&page=1`,
    )
      .then(res => res.json())
      .then(data => setMovies(data.results))
  }, [query])

  return (
    <div>
      <h1>Searched Movies</h1>

      {movies.map(each => (
        <MovieCard key={each.id} movie={each} />
      ))}
    </div>
  )
}

export default SearchResults

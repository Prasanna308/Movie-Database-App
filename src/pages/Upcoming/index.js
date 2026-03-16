import {useEffect, useState} from 'react'
import MovieCard from '../../components/MovieCard'

const Upcoming = () => {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    fetch(
      'https://api.themoviedb.org/3/movie/upcoming?api_key=YOUR_API_KEY&language=en-US&page=1',
    )
      .then(res => res.json())
      .then(data => setMovies(data.results))
  }, [])

  return (
    <div>
      <h1>Upcoming</h1>

      {movies.map(each => (
        <MovieCard key={each.id} movie={each} />
      ))}
    </div>
  )
}

export default Upcoming

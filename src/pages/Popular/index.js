import {useEffect, useState} from 'react'
import MovieCard from '../../components/MovieCard'

const Popular = () => {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    getMovies()
  }, [])

  const getMovies = async () => {
    const response = await fetch(
      'https://api.themoviedb.org/3/movie/popular?api_key=YOUR_API_KEY&language=en-US&page=1',
    )
    const data = await response.json()
    setMovies(data.results)
  }

  return (
    <div>
      <h1>Popular</h1>

      {movies.map(each => (
        <MovieCard key={each.id} movie={each} />
      ))}
    </div>
  )
}

export default Popular

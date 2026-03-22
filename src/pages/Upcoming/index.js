import {useEffect, useState} from 'react'
import MovieCard from '../../components/MovieCard'
import Pagination from '../../components/Pagination'

const Upcoming = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  useEffect(() => {
    getMovies()
  }, [page])

  const getMovies = async () => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/upcoming?api_key=YOUR_API_KEY&language=en-US&page=${page}`,
    )
    const data = await response.json()
    setMovies(data.results)
  }

  return (
    <div>
      <h1>Upcoming</h1>

      {movies.map(each => (
        <MovieCard key={each.id} movie={each} />
      ))}

      <Pagination page={page} setPage={setPage} />
    </div>
  )
}

export default Upcoming

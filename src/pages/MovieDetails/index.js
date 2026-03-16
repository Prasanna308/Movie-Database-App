import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'

const MovieDetails = () => {
  const {id} = useParams()
  const [movie, setMovie] = useState({})

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=YOUR_API_KEY&language=en-US`,
    )
      .then(res => res.json())
      .then(data => setMovie(data))
  }, [id])

  return (
    <div>
      <h1>{movie.title}</h1>
    </div>
  )
}

export default MovieDetails

import {Link} from 'react-router-dom'

const MovieCard = ({movie}) => (
  <div>
    <img src={movie.poster_path} alt={movie.title} />
    <p>{movie.title}</p>
    <p>{movie.vote_average}</p>

    <Link to={`/movie/${movie.id}`}>
      <button type="button">View Details</button>
    </Link>
  </div>
)

export default MovieCard

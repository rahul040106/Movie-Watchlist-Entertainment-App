import { Calendar, CheckCircle2, Pencil, Star, Trash2, XCircle } from "lucide-react";

function MovieCard({ movie, onEdit, onDelete, onToggle }) {
  return (
    <article className="movie-card">
      <div className="poster-frame">
        {movie.posterUrl ? (
          <img src={movie.posterUrl} alt={`${movie.title} poster`} />
        ) : (
          <span>{movie.title.charAt(0).toUpperCase()}</span>
        )}
      </div>

      <div className="movie-content">
        <div className="movie-title-row">
          <div>
            <h3>{movie.title}</h3>
            <p>{movie.genre || "Genre"}</p>
          </div>
          <span className={movie.watched ? "status watched" : "status"}>
            {movie.watched ? "Watched" : "Unwatched"}
          </span>
        </div>

        <div className="meta-row">
          <span className="rating-line">
            <Star size={17} fill="currentColor" />
            {Number(movie.rating || 0).toFixed(1)} / 10
          </span>
          {movie.releaseYear ? (
            <span>
              <Calendar size={16} />
              {movie.releaseYear}
            </span>
          ) : null}
        </div>

        {movie.notes ? <p className="notes">{movie.notes}</p> : null}

        <div className="card-actions">
          <button type="button" onClick={() => onToggle(movie._id)}>
            {movie.watched ? <XCircle size={17} /> : <CheckCircle2 size={17} />}
            {movie.watched ? "Mark Unwatched" : "Mark Watched"}
          </button>
          <button type="button" onClick={() => onEdit(movie)} aria-label={`Edit ${movie.title}`}>
            <Pencil size={17} />
          </button>
          <button type="button" onClick={() => onDelete(movie._id)} aria-label={`Delete ${movie.title}`}>
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;

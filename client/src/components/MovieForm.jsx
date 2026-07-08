import { Image, Save, ScrollText, X } from "lucide-react";

function MovieForm({ movie, setMovie, editing, saving, onSubmit, onCancel }) {
  const updateField = (field, value) => {
    setMovie((current) => ({
      ...current,
      [field]: value
    }));
  };

  return (
    <section className="form-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">{editing ? "Update Entry" : "New Entry"}</p>
          <h2>{editing ? "Edit Movie" : "Add Movie"}</h2>
        </div>
        <ScrollText size={24} />
      </div>

      <form onSubmit={onSubmit}>
        <label>
          Title
          <input
            required
            value={movie.title}
            onChange={(event) => updateField("title", event.target.value)}
            placeholder="Interstellar"
          />
        </label>

        <div className="form-row">
          <label>
            Genre
            <input
              value={movie.genre}
              onChange={(event) => updateField("genre", event.target.value)}
              placeholder="Sci-Fi"
            />
          </label>

          <label>
            Year
            <input
              min="1888"
              max="2100"
              type="number"
              value={movie.releaseYear}
              onChange={(event) => updateField("releaseYear", event.target.value)}
              placeholder="2014"
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            Rating
            <input
              min="0"
              max="10"
              step="0.1"
              type="number"
              value={movie.rating}
              onChange={(event) => updateField("rating", event.target.value)}
              placeholder="8.6"
            />
          </label>

          <label className="watch-toggle">
            <input
              type="checkbox"
              checked={movie.watched}
              onChange={(event) => updateField("watched", event.target.checked)}
            />
            Watched
          </label>
        </div>

        <label>
          Poster URL
          <span className="input-with-icon">
            <Image size={17} />
            <input
              value={movie.posterUrl}
              onChange={(event) => updateField("posterUrl", event.target.value)}
              placeholder="https://..."
            />
          </span>
        </label>

        <label>
          Notes
          <textarea
            value={movie.notes}
            onChange={(event) => updateField("notes", event.target.value)}
            placeholder="Why this movie is on the list"
            rows="4"
          />
        </label>

        <div className="form-actions">
          {editing ? (
            <button className="secondary-button" type="button" onClick={onCancel}>
              <X size={17} />
              Cancel
            </button>
          ) : null}
          <button className="primary-button" type="submit" disabled={saving}>
            <Save size={17} />
            {saving ? "Saving..." : editing ? "Save Changes" : "Add Movie"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default MovieForm;

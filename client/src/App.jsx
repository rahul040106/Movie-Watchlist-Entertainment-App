import { useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  Clapperboard,
  Film,
  ListChecks,
  LogOut,
  Search,
  Sparkles,
  UserRound
} from "lucide-react";
import api, { setAuthToken } from "./api";
import AuthPanel from "./components/AuthPanel.jsx";
import MovieCard from "./components/MovieCard.jsx";
import MovieForm from "./components/MovieForm.jsx";

const emptyMovie = {
  title: "",
  genre: "",
  releaseYear: "",
  rating: "",
  posterUrl: "",
  notes: "",
  watched: false
};

const emptyAuthForm = {
  name: "",
  email: "",
  password: ""
};

const storedToken = localStorage.getItem("movieWatchlistToken");
const storedUser = localStorage.getItem("movieWatchlistUser");

if (storedToken) {
  setAuthToken(storedToken);
}

function App() {
  const [movies, setMovies] = useState([]);
  const [formMovie, setFormMovie] = useState(emptyMovie);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(Boolean(storedToken));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState(storedUser ? JSON.parse(storedUser) : null);
  const [token, setToken] = useState(storedToken || "");
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState(emptyAuthForm);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const stats = useMemo(() => {
    const watched = movies.filter((movie) => movie.watched).length;
    return {
      total: movies.length,
      watched,
      unwatched: movies.length - watched
    };
  }, [movies]);

  const completion = stats.total ? Math.round((stats.watched / stats.total) * 100) : 0;
  const activeStatusLabel = {
    all: "All movies",
    watched: "Watched",
    unwatched: "Unwatched"
  }[status];

  const setSession = (session) => {
    setToken(session.token);
    setUser(session.user);
    setAuthToken(session.token);
    localStorage.setItem("movieWatchlistToken", session.token);
    localStorage.setItem("movieWatchlistUser", JSON.stringify(session.user));
  };

  const fetchMovies = async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { data } = await api.get("/movies", {
        params: {
          search,
          status
        }
      });
      setMovies(data);
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
        return;
      }
      setError(err.response?.data?.message || "Unable to load movies. Check the backend and MongoDB connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const debounce = setTimeout(fetchMovies, 250);
    return () => clearTimeout(debounce);
  }, [search, status, token]);

  const resetForm = () => {
    setFormMovie(emptyMovie);
    setEditingId(null);
  };

  const handleAuthSubmit = async (event) => {
    event.preventDefault();
    setAuthLoading(true);
    setAuthError("");

    try {
      const payload =
        authMode === "register"
          ? authForm
          : {
              email: authForm.email,
              password: authForm.password
            };
      const { data } = await api.post(`/auth/${authMode}`, payload);
      setSession(data);
      setAuthForm(emptyAuthForm);
      setMovies([]);
    } catch (err) {
      setAuthError(err.response?.data?.message || "Authentication failed. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setToken("");
    setUser(null);
    setMovies([]);
    resetForm();
    setAuthToken("");
    localStorage.removeItem("movieWatchlistToken");
    localStorage.removeItem("movieWatchlistUser");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...formMovie,
      releaseYear: formMovie.releaseYear ? Number(formMovie.releaseYear) : undefined,
      rating: formMovie.rating ? Number(formMovie.rating) : 0
    };

    try {
      if (editingId) {
        await api.put(`/movies/${editingId}`, payload);
      } else {
        await api.post("/movies", payload);
      }

      resetForm();
      await fetchMovies();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save movie.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (movie) => {
    setEditingId(movie._id);
    setFormMovie({
      title: movie.title || "",
      genre: movie.genre || "",
      releaseYear: movie.releaseYear || "",
      rating: movie.rating || "",
      posterUrl: movie.posterUrl || "",
      notes: movie.notes || "",
      watched: Boolean(movie.watched)
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggle = async (id) => {
    setError("");

    try {
      await api.patch(`/movies/${id}/toggle`);
      await fetchMovies();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update watch status.");
    }
  };

  const handleDelete = async (id) => {
    setError("");

    try {
      await api.delete(`/movies/${id}`);
      await fetchMovies();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete movie.");
    }
  };

  if (!token || !user) {
    return (
      <AuthPanel
        authMode={authMode}
        authForm={authForm}
        setAuthMode={setAuthMode}
        setAuthForm={setAuthForm}
        loading={authLoading}
        error={authError}
        onSubmit={handleAuthSubmit}
      />
    );
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="app-brand">
          <span>
            <Clapperboard size={24} />
          </span>
          <div>
            <strong>Movie Watchlist</strong>
            <small>MERN Entertainment Dashboard</small>
          </div>
        </div>

        <div className="account-menu">
          <span>
            <UserRound size={17} />
            {user.name}
          </span>
          <button type="button" onClick={handleLogout}>
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Entertainment Tracker</p>
          <h1>Movie Watchlist</h1>
          <p className="hero-text">
            Build a personal library, keep track of what is pending, and update watch status in one clean dashboard.
          </p>
          <div className="hero-actions" aria-label="Watchlist progress">
            <span>
              <BadgeCheck size={18} />
              {completion}% complete
            </span>
            <span>
              <Sparkles size={18} />
              {stats.unwatched} planned
            </span>
          </div>
        </div>
        <div className="hero-panel" aria-label="Current watchlist status">
          <Clapperboard size={34} />
          <strong>{stats.total}</strong>
          <span>movies saved</span>
          <div className="progress-track">
            <div style={{ width: `${completion}%` }} />
          </div>
        </div>
      </section>

      <section className="summary-grid" aria-label="Watchlist summary">
        <article>
          <span>Total Movies</span>
          <strong>{stats.total}</strong>
        </article>
        <article>
          <span>Watched</span>
          <strong>{stats.watched}</strong>
        </article>
        <article>
          <span>Unwatched</span>
          <strong>{stats.unwatched}</strong>
        </article>
      </section>

      <section className="workspace">
        <aside className="side-panel">
          <MovieForm
            movie={formMovie}
            setMovie={setFormMovie}
            editing={Boolean(editingId)}
            saving={saving}
            onSubmit={handleSubmit}
            onCancel={resetForm}
          />
        </aside>

        <section className="list-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Library</p>
              <h2>{activeStatusLabel}</h2>
            </div>
            <ListChecks size={26} />
          </div>

          <div className="toolbar">
            <label className="search-box">
              <Search size={18} />
              <input
                type="search"
                placeholder="Search title, genre, notes"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>

            <div className="segmented-control" aria-label="Filter movies by status">
              {["all", "watched", "unwatched"].map((item) => (
                <button
                  className={status === item ? "active" : ""}
                  key={item}
                  type="button"
                  onClick={() => setStatus(item)}
                >
                  {item === "all" ? "All" : item[0].toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {error ? <p className="error-message">{error}</p> : null}

          {loading ? (
            <div className="skeleton-list" aria-label="Loading movies">
              <span />
              <span />
              <span />
            </div>
          ) : movies.length ? (
            <div className="movie-grid">
              {movies.map((movie) => (
                <MovieCard
                  key={movie._id}
                  movie={movie}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onToggle={handleToggle}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Film size={30} />
              <strong>No movies found</strong>
              <span>Add a movie or change the current search and filter.</span>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;

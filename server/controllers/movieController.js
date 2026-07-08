import mongoose from "mongoose";
import Movie from "../models/Movie.js";

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const moviePayload = (body) => ({
  title: body.title,
  genre: body.genre,
  releaseYear: body.releaseYear,
  rating: body.rating,
  posterUrl: body.posterUrl,
  notes: body.notes,
  watched: body.watched
});

export const getMovies = async (req, res, next) => {
  try {
    const { search = "", status = "all" } = req.query;
    const query = { userId: req.user._id };

    if (search.trim()) {
      query.$or = [
        { title: { $regex: search.trim(), $options: "i" } },
        { genre: { $regex: search.trim(), $options: "i" } },
        { notes: { $regex: search.trim(), $options: "i" } }
      ];
    }

    if (status === "watched") {
      query.watched = true;
    }

    if (status === "unwatched") {
      query.watched = false;
    }

    const movies = await Movie.find(query).sort({ createdAt: -1 });
    res.json(movies);
  } catch (error) {
    next(error);
  }
};

export const createMovie = async (req, res, next) => {
  try {
    const movie = await Movie.create({ ...moviePayload(req.body), userId: req.user._id });
    res.status(201).json(movie);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

export const updateMovie = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      res.status(400);
      throw new Error("Invalid movie id");
    }

    const movie = await Movie.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      moviePayload(req.body),
      {
        new: true,
        runValidators: true
      }
    );

    if (!movie) {
      res.status(404);
      throw new Error("Movie not found");
    }

    res.json(movie);
  } catch (error) {
    next(error);
  }
};

export const toggleWatched = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      res.status(400);
      throw new Error("Invalid movie id");
    }

    const movie = await Movie.findOne({ _id: req.params.id, userId: req.user._id });

    if (!movie) {
      res.status(404);
      throw new Error("Movie not found");
    }

    movie.watched = !movie.watched;
    await movie.save();

    res.json(movie);
  } catch (error) {
    next(error);
  }
};

export const deleteMovie = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      res.status(400);
      throw new Error("Invalid movie id");
    }

    const movie = await Movie.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

    if (!movie) {
      res.status(404);
      throw new Error("Movie not found");
    }

    res.json({ message: "Movie deleted" });
  } catch (error) {
    next(error);
  }
};

import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    title: {
      type: String,
      required: [true, "Movie title is required"],
      trim: true,
      maxlength: [120, "Title cannot exceed 120 characters"]
    },
    genre: {
      type: String,
      trim: true,
      maxlength: [60, "Genre cannot exceed 60 characters"],
      default: "Drama"
    },
    releaseYear: {
      type: Number,
      min: [1888, "Release year must be valid"],
      max: [2100, "Release year must be valid"]
    },
    rating: {
      type: Number,
      min: [0, "Rating cannot be below 0"],
      max: [10, "Rating cannot exceed 10"],
      default: 0
    },
    posterUrl: {
      type: String,
      trim: true,
      default: ""
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, "Notes cannot exceed 500 characters"],
      default: ""
    },
    watched: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

movieSchema.index({ title: "text", genre: "text", notes: "text" });

const Movie = mongoose.model("Movie", movieSchema);

export default Movie;

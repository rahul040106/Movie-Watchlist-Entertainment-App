import express from "express";
import {
  createMovie,
  deleteMovie,
  getMovies,
  toggleWatched,
  updateMovie
} from "../controllers/movieController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.route("/").get(getMovies).post(createMovie);
router.route("/:id").put(updateMovie).delete(deleteMovie);
router.patch("/:id/toggle", toggleWatched);

export default router;

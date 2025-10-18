import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}?language=en-US`,
          {
            headers: {
              accept: "application/json",
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxOWVkMGNiOTEzOThlYTQ0NzM2NWFlM2RjOTUxMTdlOSIsIm5iZiI6MTczNzEyMDY0MC4xNjUsInN1YiI6IjY3OGE1YjgwMTAyYzE3OTRlZjFkMzE0OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.KmCFAczPtdxO2EIBMSA5S52hjE4herNj1U4bsxa4EQw",
            },
          }
        );
        setMovie(response.data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
    };

    fetchMovie();
  }, [id]);

  if (!movie) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="w-full flex-row md:flex mx-auto p-6 text-center text-gray-800 dark:text-gray-100">
      <div className="md:w-1/2 w-full p-4">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="mx-auto w-full rounded-lg shadow-lg mb-6"
        />
      </div>

      <div className="text-left p-4 w-full md:w-1/2">
        <h1 className="text-4xl text-indigo-600 font-bold mb-4">{movie.title}</h1>
        <p className="text-gray-500 italic mb-4">{movie.tagline}</p>
        <p className="mb-4">{movie.overview}</p>
        <p>
          <strong>Release Date:</strong> {movie.release_date}
        </p>
        <p>
          <strong>Rating:</strong> ⭐ {movie.vote_average} / 10
        </p>
        <p>
          <strong>Runtime:</strong> {movie.runtime} min
        </p>
      </div>

    </div>
  );
};

export default MovieDetails;

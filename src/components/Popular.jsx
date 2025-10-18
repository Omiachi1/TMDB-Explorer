import React, { useEffect, useState } from "react";
import axios from "axios";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Popular = () => {
  const [popular, setPopular] = useState([]);

  useEffect(() => {
    const fetchPopularMovies = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
          {
            headers: {
              accept: "application/json",
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxOWVkMGNiOTEzOThlYTQ0NzM2NWFlM2RjOTUxMTdlOSIsIm5iZiI6MTczNzEyMDY0MC4xNjUsInN1YiI6IjY3OGE1YjgwMTAyYzE3OTRlZjFkMzE0OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.KmCFAczPtdxO2EIBMSA5S52hjE4herNj1U4bsxa4EQw",
            },
          }
        );
        setPopular(response.data.results);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    fetchPopularMovies();
  }, []);

  // Slick settings (responsive)
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 768, // below 768px → mobile
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="mt-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        Popular Movies
      </h2>

      <Slider {...settings} className="rounded-2xl">
        {popular.map((movie) => (
          <Link to={`/movies/${movie.id}`}
            key={movie.id}
            className="px-2" 
          >
            <div className="relative w-full h-[400px] rounded-xl overflow-hidden shadow-md">
              {/* Background image */}
              <img
                src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                alt={movie.title}
                className="object-cover w-full h-full"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              {/* Movie info */}
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-2xl font-bold drop-shadow-md">
                  {movie.title}
                </h3>
                <p className="text-sm text-gray-300 line-clamp-2 max-w-md">
                  {movie.overview || "No description available."}
                </p>
                <div className="mt-2 flex items-center gap-3 text-sm">
                  <span className="bg-yellow-400 text-black px-3 py-1 rounded-full font-semibold">
                    ★ {movie.vote_average?.toFixed(1)}
                  </span>
                  <span>{movie.release_date?.slice(0, 4)}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </Slider>
    </div>
  );
};

export default Popular;

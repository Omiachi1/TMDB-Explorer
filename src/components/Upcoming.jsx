import React, { useEffect, useState } from "react";
import axios from "axios";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";

const Upcoming = () => {
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    const fetchUpcomingMovies = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1",
          {
            headers: {
              accept: "application/json",
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxOWVkMGNiOTEzOThlYTQ0NzM2NWFlM2RjOTUxMTdlOSIsIm5iZiI6MTczNzEyMDY0MC4xNjUsInN1YiI6IjY3OGE1YjgwMTAyYzE3OTRlZjFkMzE0OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.KmCFAczPtdxO2EIBMSA5S52hjE4herNj1U4bsxa4EQw",
            },
          }
        );
        setUpcoming(response.data.results);
      } catch (error) {
        console.error("Error fetching upcoming movies:", error);
      }
    };

    fetchUpcomingMovies();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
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
    <div className="mt-10">
      <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        Upcoming Movies
      </h2>

      <Slider {...settings} className="rounded-2xl">
        {upcoming.map((movie) => (
          <Link to={`/movies/${movie.id}`} key={movie.id} className="px-2">
            <div className="relative w-full h-[65vh] rounded-xl overflow-hidden shadow-lg">
              {/* Background image */}
              <img
                src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                alt={movie.title}
                className="object-cover w-full h-full"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              {/* Movie info */}
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-3xl font-bold mb-2 drop-shadow-md">
                  {movie.title}
                </h3>
                <p className="text-sm text-gray-300 max-w-2xl line-clamp-3">
                  {movie.overview || "No description available."}
                </p>

                <div className="mt-3 flex items-center gap-3 text-sm">
                  <span className="bg-yellow-400 text-black px-3 py-1 rounded-full font-semibold">
                    ★ {movie.vote_average?.toFixed(1)}
                  </span>
                  <span className="text-gray-200">
                    {movie.release_date?.slice(0, 4)}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </Slider>
    </div>
  );
};

export default Upcoming;

import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { motion as Motion, AnimatePresence } from "framer-motion";
 // 👈 added

const Search = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === "") {
      setResults([]);
      return;
    }

    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
          value
        )}&include_adult=false&language=en-US&page=1`,
        {
          headers: {
            accept: "application/json",
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxOWVkMGNiOTEzOThlYTQ0NzM2NWFlM2RjOTUxMTdlOSIsInN1YiI6IjY3OGE1YjgwMTAyYzE3OTRlZjFkMzE0OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.KmCFAczPtdxO2EIBMSA5S52hjE4herNj1U4bsxa4EQw",
          },
        }
      );

      setResults(response.data.results);
    } catch (error) {
      console.error("Error fetching search results:", error);
      setResults([]);
    }
  };

  return (
    <div className="w-full items-center my-8 relative">
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search for a movie..."
        value={query}
        onChange={handleSearch}
        className="w-full p-3 border rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-400"
      />

      {/* Floating Results Box with animation */}
      <AnimatePresence>
        {query && (
          <Motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 w-full
              bg-white/30 dark:bg-gray-800/30
              backdrop-blur-md border border-white/5
              shadow-lg rounded-md p-2 z-50
              max-h-[40vh] overflow-y-auto flex flex-col
              divide-y divide-white/10"
          >
            {results.length > 0 ? (
              results.map((movie) => (
                <Link
                  to={`/movies/${movie.id}`}
                  key={movie.id}
                  className="p-3 w-full hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition flex flex-col sm:flex-row sm:items-center sm:justify-between"
                >
                  {movie.title}{" "}
                  <span className="text-gray-500 text-sm">
                    ({movie.release_date?.slice(0, 4)})
                  </span>
                </Link>
              ))
            ) : (
              <p className="text-gray-500 text-center p-2">No results found</p>
            )}
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Search;

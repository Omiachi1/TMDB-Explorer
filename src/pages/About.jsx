import React from 'react'

const About = () => {
  return (
    <div>
      <h1 className='text-center font-bold text-4xl mb-8'>About This Website</h1>
      <p className='text-xl w-[80%] mx-auto text-justify '>This website uses <span className='text-indigo-600 font-bold'>The Movie Database (TMDB) API</span>  to bring you the latest, most popular, and top-rated movies from around the world.
        Explore a vast collection of cinematic content — from blockbuster hits to upcoming releases — and discover detailed information about each film, including titles, overviews, ratings, and release dates. Whether you’re a movie enthusiast or just looking for something new to watch, our platform helps you stay connected to the world of entertainment.
        Our goal is to build a modern, fully responsive web application using React Router v7 for smooth navigation and Tailwind CSS for a sleek, dynamic user interface that enhances your movie browsing experience.</p>
    </div>
  )
}

export default About
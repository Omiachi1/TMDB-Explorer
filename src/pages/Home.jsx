import React from 'react'
import NowPlaying from '../components/NowPlaying'
import Popular from '../components/Popular'
import TopRated from '../components/TopRated'
import Upcoming from '../components/Upcoming'
import Search from '../components/Search'

const Home = () => {
  return (
    <div> 
        <NowPlaying />
        <Popular />
        <TopRated />
        <Upcoming />
    </div>
  )
} 

export default Home
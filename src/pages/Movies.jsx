import React from 'react'
import Search from '../components/Search'
import NowPlaying from '../components/NowPlaying'
import Popular from '../components/Popular'
import Upcoming from '../components/Upcoming'

const Movies = () => {
  return (
    <div>
      <Search />
      <NowPlaying />
      <Popular />
      <Upcoming />
    </div>
  )
}

export default Movies
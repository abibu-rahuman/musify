import React from 'react'
import AlbumSidebar from './AlbumSidebar'
import AlbumContent from './AlbumContent'
import AuthContext from '../Context/AuthContext'
import { myGarage } from '../Context/AuthContext'
import { useContext } from 'react'

const AlbumContainer = () => {
  const {
    currentSongIndex,
    setCurrentSongIndex,
    songs,
    isPlaying,
    setIsPlaying
  } = useContext(myGarage);
  return (
    <>
    <section className='w-full h-[calc(100vh-70px)] flex  bg-slate-800'>
    <AlbumSidebar/>
    <AlbumContent/>
    </section>
    <AuthContext/>
    {currentSongIndex !== null && (
        <CustomAudioPlayer
          songs={songs}
          isPlaying={isPlaying}
          currentSongIndex={currentSongIndex}
          onPlayPauseChange={setIsPlaying}
          onSongChange={setCurrentSongIndex}
          songUrlKey="url"
          songNameKey="title"
          songThumbnailKey="thumbnail" 
          songSingerKey="singer"
        />
      )}
    </>
  )
}

export default AlbumContainer
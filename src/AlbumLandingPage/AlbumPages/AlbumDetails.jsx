import React, { useContext } from "react";
import { useLocation } from "react-router-dom";
import { myGarage } from "../../Context/AuthContext";

const AlbumDetails = () => {

  let {songs:sg,setSongs,isPlaying,setIsPlaying,currentSongIndex, setCurrentSongIndex}=useContext(myGarage);
  let location = useLocation();
  let albumData = location?.state;
  console.log(albumData);
  let songs = albumData?.songs || [];
  console.log(songs);

  function handleSongclick(index){
    setSongs(song);
    setCurrentSongIndex(index)
    if(currentSongIndex == index){
    setIsPlaying(!isPlaying)
  }
  else{
    setIsPlaying(true)
  }
  }
  return (
    <section className="text-white w-full h-min-[calc(100vh-70px)] border flex flex-col justify-center items-center pt-10 mb-[100px]">
      <article className="w-[90%] h-[400px] flex bg-gray-900">
        <aside className="basis-[30%] h-full p-5">
          <img
            src={albumData?.Thumbnail}
            alt=""
            className="w-full h-full object-cover rounded-md"
          />
        </aside>
        <aside className="basis-[70%] ">
          <h1 className="text-5xl font-bold py-3 tracking-wider">
            {albumData?.title}
          </h1>
          <p className="gap-2">
            <span className="font-semibold text-gray-300">Description:</span>
            <span className="">{albumData?.description}</span>
          </p>
          <p className="gap-2">
            <span className="font-semibold text-gray-300">Language:</span>
            <span className="">{albumData?.lang}</span>
          </p>
          <p className="gap-2">
            <span className="font-semibold text-gray-300">Release Date:</span>
            <span className="">{albumData?.daterelease}</span>
          </p>
          <p className=" gap-2">
            <span className="font-semibold text-gray-300">Starcast:</span>
            <span className="">{albumData?.starcast}</span>
          </p>
          <p className="gap-2">
            <span className="font-semibold text-gray-300">Movie Director:</span>
            <span className="">{albumData?.director}</span>
          </p>
          <p className="gap-2">
            <span className="font-semibold text-gray-300">
              Number of Tracks:
            </span>
            <span className="">{albumData?.albumSongsCount}</span>
          </p>
        </aside>
      </article>
      <main className="w-[90%] border mt-4 mb-8">
        <h1 className="text-2xl font-semibold py-3">Songs Collection</h1>
        <table className="bg-gray-900 w-full">
          <thead>
            <tr className="bg-gray-900">
              <th className="p-2">Track No</th>
              <th className="p-2">Song Thumbnail</th>
              <th className="p-2">Song Name</th>
              <th className="p-2">Song Singers</th>
              <th className="p-2">Song Music Director</th>
              <th className="p-2">Song Duration</th>
              <th className="p-2">Song Size</th>
            </tr>
          </thead>
          <tbody>
            {songs.length > 0 ? (
              songs.map((song, index) => (
                <tr
                  onClick={() => handleSongclick(index)}
                  key={index}
                  className=" space-y-2  border-t-1 border-gray-600 hover:ring-[1px] transition-all duration-100"
                >
                  <td className="text-center">{index + 1}</td>
                  <td className="p-2 flex justify-center items-center">
                    <img
                      src={song?.songThumbnail}
                      alt=""
                      className="w-[100px] h-[60px] rounded"
                    />
                  </td>
                  <td className="text-center p-2">{song?.songTitle}</td>
                  <td className="text-center p-2">{song?.songSingers}</td>
                  <td className="text-center p-2">
                    {song?.songMusicDirectors}
                  </td>
                  <td className="text-center p-2">{song?.duration}</td>
                  <td className="text-center p-2">{song?.size}</td>
                </tr>
              ))
            ) : (
              <p>Songs collection not found</p>
            )}
          </tbody>
          <tfoot></tfoot>
        </table>
      </main>
    </section>
  );
};

export default AlbumDetails;
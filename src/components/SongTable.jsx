import React from "react";
import { FaPause, FaPlay } from "react-icons/fa";
import { MdDeleteOutline, MdPlaylistAdd, MdQueueMusic } from "react-icons/md";
import toast from "react-hot-toast";
import { usePlayer } from "../Context/PlayerContext";

const SongTable = ({ songs, onAddToPlaylist, onRemove, showAlbum = false }) => {
  const { currentSong, isPlaying, playSong, addToQueue } = usePlayer();

  if (!songs.length) return <p className="p-6 text-slate-400">No songs here yet.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="text-slate-400 text-sm border-b border-slate-700">
            <th className="p-2 w-14 text-center">Play</th>
            <th className="p-2">Title</th>
            <th className="p-2 hidden md:table-cell">{showAlbum ? "Album" : "Music director"}</th>
            <th className="p-2 hidden sm:table-cell">Duration</th>
            <th className="p-2 w-32 text-right">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {songs.map((song, i) => {
            const active = currentSong?.id === song.id;
            const playing = active && isPlaying;
            return (
              <tr
                key={`${song.id}-${i}`}
                className={`border-b border-slate-800 hover:bg-slate-800/70 ${active ? "bg-slate-800" : ""}`}
              >
                <td className="p-2 text-center">
                  <button
                    onClick={() => playSong(songs, i)}
                    aria-label={`${playing ? "Pause" : "Play"} ${song.title}`}
                    className={`w-9 h-9 rounded-full inline-flex items-center justify-center ${
                      active ? "bg-purple-600 text-white" : "bg-slate-700 text-slate-200 hover:bg-purple-600"
                    }`}
                  >
                    {playing ? <FaPause size={12} /> : <FaPlay size={12} className="ml-0.5" />}
                  </button>
                </td>
                <td className="p-2">
                  <div className="flex items-center gap-3 min-w-0">
                    {song.thumbnail && (
                      <img src={song.thumbnail} alt="" className="w-12 h-12 rounded object-cover shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className={`font-semibold truncate ${active ? "text-purple-300" : ""}`}>{song.title}</p>
                      <p className="text-sm text-slate-400 truncate">{song.singer}</p>
                    </div>
                  </div>
                </td>
                <td className="p-2 hidden md:table-cell text-slate-300">
                  {showAlbum ? song.albumTitle : song.director}
                </td>
                <td className="p-2 hidden sm:table-cell text-slate-300">{song.duration}</td>
                <td className="p-2">
                  <div className="flex justify-end gap-1 text-slate-300">
                    <button
                      title="Add to queue"
                      aria-label={`Add ${song.title} to queue`}
                      onClick={() => {
                        addToQueue(song);
                        toast.success("Added to queue");
                      }}
                      className="p-2 rounded hover:bg-slate-700"
                    >
                      <MdQueueMusic size={20} />
                    </button>
                    {onAddToPlaylist && (
                      <button
                        title="Add to playlist"
                        aria-label={`Add ${song.title} to a playlist`}
                        onClick={() => onAddToPlaylist(song)}
                        className="p-2 rounded hover:bg-slate-700"
                      >
                        <MdPlaylistAdd size={22} />
                      </button>
                    )}
                    {onRemove && (
                      <button
                        title="Remove from playlist"
                        aria-label={`Remove ${song.title}`}
                        onClick={() => onRemove(song)}
                        className="p-2 rounded hover:bg-slate-700 hover:text-red-400"
                      >
                        <MdDeleteOutline size={20} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default SongTable;

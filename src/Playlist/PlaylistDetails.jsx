import React, { useEffect, useState } from "react";
import { deleteDoc, doc, onSnapshot, updateDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaPlay } from "react-icons/fa";
import { MdDeleteOutline, MdShuffle } from "react-icons/md";
import { _DB } from "../Backend/Firebase";
import Loader from "../components/Loader";
import SongTable from "../components/SongTable";
import { useAuth } from "../Context/AuthContext";
import { usePlayer } from "../Context/PlayerContext";
import { shuffled } from "../utils/songs";
import { btnGhost, btnPrimary, inputCls } from "../utils/ui";

const PlaylistDetails = () => {
  const { id } = useParams();
  const { Authuser } = useAuth();
  const { playQueue } = usePlayer();
  const navigate = useNavigate();
  const [playlist, setPlaylist] = useState(undefined); // undefined = loading, null = missing
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(_DB, "playlists", id),
      (snap) => setPlaylist(snap.exists() ? { id: snap.id, ...snap.data() } : null),
      () => setPlaylist(null)
    );
    return () => unsubscribe();
  }, [id]);

  if (playlist === undefined) return <Loader />;
  if (playlist === null || playlist.ownerId !== Authuser?.uid)
    return (
      <div className="p-10 text-center">
        <p className="text-slate-300 mb-4">This playlist was not found.</p>
        <Link to="/playlists" className={btnPrimary}>Back to playlists</Link>
      </div>
    );

  const songs = playlist.songs || [];

  async function removeSong(song) {
    try {
      await updateDoc(doc(_DB, "playlists", id), { songs: songs.filter((s) => s.id !== song.id) });
      toast.success("Removed from playlist");
    } catch (err) {
      console.log(err);
      toast.error("Could not remove the song");
    }
  }

  async function saveName(e) {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await updateDoc(doc(_DB, "playlists", id), { name: name.trim() });
      setEditing(false);
    } catch (err) {
      toast.error("Could not rename the playlist");
    }
  }

  async function removePlaylist() {
    if (!window.confirm(`Delete "${playlist.name}"? This cannot be undone.`)) return;
    try {
      await deleteDoc(doc(_DB, "playlists", id));
      toast.success("Playlist deleted");
      navigate("/playlists");
    } catch (err) {
      toast.error("Could not delete the playlist");
    }
  }

  return (
    <section className="p-4 md:p-6">
      <header className="bg-slate-800 rounded-lg p-5 flex flex-col gap-4">
        {editing ? (
          <form onSubmit={saveName} className="flex gap-2 max-w-md">
            <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} aria-label="Playlist name" autoFocus />
            <button className={btnPrimary}>Save</button>
            <button type="button" onClick={() => setEditing(false)} className={btnGhost}>Cancel</button>
          </form>
        ) : (
          <h1 className="text-3xl md:text-4xl font-extrabold break-words">{playlist.name}</h1>
        )}
        <p className="text-slate-400">{songs.length} songs</p>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => playQueue(songs, 0)} disabled={!songs.length} className={`${btnPrimary} inline-flex items-center gap-2`}>
            <FaPlay size={12} /> Play all
          </button>
          <button onClick={() => playQueue(shuffled(songs), 0)} disabled={!songs.length} className={`${btnGhost} inline-flex items-center gap-2`}>
            <MdShuffle size={18} /> Shuffle
          </button>
          <button onClick={() => { setName(playlist.name); setEditing(true); }} className={btnGhost}>
            Rename
          </button>
          <button onClick={removePlaylist} className={`${btnGhost} inline-flex items-center gap-1 hover:text-red-400`}>
            <MdDeleteOutline size={18} /> Delete playlist
          </button>
        </div>
      </header>

      <div className="mt-6 bg-slate-800/60 rounded-lg">
        {songs.length === 0 ? (
          <p className="p-6 text-slate-400">
            This playlist is empty. Browse <Link to="/" className="text-purple-300 underline">albums</Link> and use the
            playlist button next to a song.
          </p>
        ) : (
          <SongTable songs={songs} onRemove={removeSong} showAlbum />
        )}
      </div>
    </section>
  );
};

export default PlaylistDetails;

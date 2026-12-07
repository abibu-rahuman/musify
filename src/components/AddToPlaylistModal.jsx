import { arrayUnion, doc, updateDoc } from "firebase/firestore";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { _DB } from "../Backend/Firebase";
import { useAuth } from "../Context/AuthContext";
import { createPlaylist, usePlaylists } from "../hooks/usePlaylists";
import { btnPrimary, inputCls } from "../utils/ui";

const AddToPlaylistModal = ({ song, onClose }) => {
  const { Authuser } = useAuth();
  const { playlists, loading } = usePlaylists();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  async function add(pl) {
    if (pl.songs?.some((s) => s.id === song.id)) {
      toast(`Already in "${pl.name}"`);
      return;
    }
    try {
      await updateDoc(doc(_DB, "playlists", pl.id), { songs: arrayUnion(song) });
      toast.success(`Added to "${pl.name}"`);
      onClose();
    } catch (err) {
      console.log(err);
      toast.error("Could not add the song");
    }
  }

  async function create(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    try {
      await createPlaylist(Authuser.uid, name.trim(), "", [song]);
      toast.success(`Created "${name.trim()}"`);
      onClose();
    } catch (err) {
      console.log(err);
      toast.error("Could not create the playlist");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Add to playlist"
    >
      <div
        className="bg-slate-800 border border-slate-600 rounded-lg w-full max-w-sm p-5 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold">Add to playlist</h2>
        <p className="text-sm text-slate-400 truncate mb-4">{song.title}</p>

        {!Authuser ? (
          <p className="text-slate-300">
            <Link to="/Login" onClick={onClose} className="text-purple-300 underline">
              Log in
            </Link>{" "}
            to save songs to playlists.
          </p>
        ) : (
          <>
            <ul className="max-h-52 overflow-y-auto mb-4 space-y-1">
              {loading && <li className="text-slate-400">Loading…</li>}
              {!loading && playlists.length === 0 && (
                <li className="text-slate-400">You have no playlists yet. Create one below.</li>
              )}
              {playlists.map((pl) => (
                <li key={pl.id}>
                  <button
                    onClick={() => add(pl)}
                    className="w-full text-left px-3 py-2 rounded hover:bg-slate-700 flex justify-between"
                  >
                    <span className="truncate">{pl.name}</span>
                    <span className="text-slate-400 text-sm shrink-0">{pl.songs?.length || 0} songs</span>
                  </button>
                </li>
              ))}
            </ul>
            <form onSubmit={create} className="flex gap-2">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="New playlist name"
                aria-label="New playlist name"
                className={inputCls}
              />
              <button className={`${btnPrimary} shrink-0`} disabled={busy}>
                Create
              </button>
            </form>
          </>
        )}
        <button onClick={onClose} className="mt-4 text-sm text-slate-400 hover:text-white">
          Close
        </button>
      </div>
    </div>
  );
};

export default AddToPlaylistModal;

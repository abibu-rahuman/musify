import React, { useState } from "react";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";
import { MdQueueMusic } from "react-icons/md";
import Loader from "../components/Loader";
import { useAuth } from "../Context/AuthContext";
import { createPlaylist, usePlaylists } from "../hooks/usePlaylists";
import { btnPrimary, inputCls } from "../utils/ui";

const Playlists = () => {
  const { Authuser } = useAuth();
  const { playlists, loading } = usePlaylists();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleCreate(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    try {
      const id = await createPlaylist(Authuser.uid, name.trim());
      setName("");
      toast.success("Playlist created");
      navigate(`/playlists/${id}`);
    } catch (err) {
      console.log(err);
      toast.error("Could not create the playlist");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="p-4 md:p-6">
      <header className="mb-5">
        <h1 className="text-2xl font-bold mb-3">My playlists</h1>
        <form onSubmit={handleCreate} className="flex gap-2 max-w-md">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New playlist name"
            aria-label="New playlist name"
            className={inputCls}
          />
          <button className={`${btnPrimary} shrink-0`} disabled={busy}>
            Create playlist
          </button>
        </form>
      </header>

      {loading ? (
        <Loader />
      ) : playlists.length === 0 ? (
        <p className="text-slate-400 py-8">
          No playlists yet. Name one above, or use the playlist button next to any song.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {playlists.map((pl) => {
            const cover = pl.songs?.[0]?.thumbnail;
            return (
              <NavLink
                key={pl.id}
                to={`/playlists/${pl.id}`}
                className="bg-slate-800 rounded-lg p-3 hover:bg-slate-700 hover:ring-1 hover:ring-purple-400 transition"
              >
                {cover ? (
                  <img src={cover} alt="" className="w-full aspect-square object-cover rounded-md" />
                ) : (
                  <div className="w-full aspect-square rounded-md bg-slate-700 flex items-center justify-center">
                    <MdQueueMusic size={48} className="text-slate-400" />
                  </div>
                )}
                <h2 className="mt-3 font-bold truncate">{pl.name}</h2>
                <p className="text-sm text-slate-400">{pl.songs?.length || 0} songs</p>
              </NavLink>
            );
          })}
        </div>
      )}
    </article>
  );
};

export default Playlists;

import React, { useEffect, useState } from "react";
import { collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import { MdDeleteOutline } from "react-icons/md";
import { _DB } from "../../Backend/Firebase";
import Loader from "../../components/Loader";

const ManageAlbums = () => {
  const [albums, setAlbums] = useState(null);

  async function load() {
    try {
      const snap = await getDocs(collection(_DB, "music_musify"));
      setAlbums(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      toast.error("Could not load albums");
      setAlbums([]);
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function removeAlbum(a) {
    if (!window.confirm(`Delete the album "${a.title}" and all its songs?`)) return;
    try {
      await deleteDoc(doc(_DB, "music_musify", a.id));
      toast.success("Album deleted");
      load();
    } catch (err) {
      toast.error("Could not delete the album");
    }
  }

  async function removeSong(a, song) {
    if (!window.confirm(`Remove "${song.songTitle}" from ${a.title}?`)) return;
    try {
      const songs = (a.songs || []).filter((s) => s.url !== song.url);
      await updateDoc(doc(_DB, "music_musify", a.id), { songs, albumSongsCount: songs.length });
      toast.success("Song removed");
      load();
    } catch (err) {
      toast.error("Could not remove the song");
    }
  }

  if (!albums) return <Loader />;

  return (
    <section className="p-4 md:p-6 max-w-4xl">
      <h1 className="text-2xl font-bold mb-2">Manage albums</h1>
      <p className="text-slate-400 text-sm mb-5">
        Deleting removes the album from MusiFy. The uploaded files stay in your Cloudinary library.
      </p>
      {albums.length === 0 && <p className="text-slate-400">No albums yet.</p>}
      <div className="space-y-4">
        {albums.map((a) => (
          <article key={a.id} className="bg-slate-800 rounded-lg p-4">
            <header className="flex items-center gap-3">
              <img src={a.Thumbnail} alt="" className="w-14 h-14 rounded object-cover" />
              <div className="flex-1 min-w-0">
                <h2 className="font-bold truncate">{a.title}</h2>
                <p className="text-sm text-slate-400">{a.songs?.length || 0} songs</p>
              </div>
              <button
                onClick={() => removeAlbum(a)}
                className="inline-flex items-center gap-1 text-sm px-3 py-2 rounded border border-slate-600 hover:text-red-400 hover:bg-slate-700"
              >
                <MdDeleteOutline size={18} /> Delete album
              </button>
            </header>
            {a.songs?.length > 0 && (
              <ul className="mt-3 divide-y divide-slate-700">
                {a.songs.map((s) => (
                  <li key={s.url} className="py-2 flex items-center justify-between gap-3">
                    <span className="truncate">{s.songTitle}</span>
                    <button
                      onClick={() => removeSong(a, s)}
                      aria-label={`Remove ${s.songTitle}`}
                      className="p-1 text-slate-400 hover:text-red-400"
                    >
                      <MdDeleteOutline size={20} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default ManageAlbums;

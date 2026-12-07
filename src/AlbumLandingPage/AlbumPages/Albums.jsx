import React, { useEffect, useMemo, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import toast from "react-hot-toast";
import { NavLink } from "react-router-dom";
import { SiApplemusic } from "react-icons/si";
import { _DB } from "../../Backend/Firebase";
import Loader from "../../components/Loader";
import { inputCls } from "../../utils/ui";

const Albums = () => {
  const [albums, setAlbums] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchAlbums() {
      try {
        const snap = await getDocs(collection(_DB, "music_musify"));
        setAlbums(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.log(err);
        toast.error("Could not load albums");
        setAlbums([]);
      }
    }
    fetchAlbums();
  }, []);

  const filtered = useMemo(() => {
    if (!albums) return [];
    const q = search.trim().toLowerCase();
    if (!q) return albums;
    return albums.filter((a) =>
      [a.title, a.starcast, a.director, a.lang, ...(a.songs || []).map((s) => s.songTitle)]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [albums, search]);

  if (!albums) return <Loader label="Loading albums…" />;

  return (
    <article className="p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <SiApplemusic className="text-3xl text-purple-400" />
          <h1 className="text-2xl font-bold">Popular albums</h1>
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search albums, songs, cast…"
          aria-label="Search albums"
          className={`${inputCls} max-w-xs`}
        />
      </header>

      {filtered.length === 0 ? (
        <p className="text-slate-400 py-10">
          {albums.length === 0 ? "No albums yet. An admin can create the first one." : "No albums match your search."}
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((a) => (
            <NavLink
              key={a.id}
              to={`/albumDetails/${a.id}`}
              className="bg-slate-800 rounded-lg p-3 hover:bg-slate-700 hover:ring-1 hover:ring-purple-400 transition"
            >
              <img src={a.Thumbnail} alt="" className="w-full aspect-square object-cover rounded-md" />
              <h2 className="mt-3 font-bold truncate">{a.title}</h2>
              <p className="text-sm text-slate-400 truncate">
                {a.lang}
                {a.lang && a.songs?.length ? " • " : ""}
                {a.songs?.length ? `${a.songs.length} songs` : ""}
              </p>
            </NavLink>
          ))}
        </div>
      )}
    </article>
  );
};

export default Albums;

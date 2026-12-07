import React, { useEffect, useMemo, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";
import { FaPlay } from "react-icons/fa";
import { MdShuffle } from "react-icons/md";
import { _DB } from "../../Backend/Firebase";
import AddToPlaylistModal from "../../components/AddToPlaylistModal";
import Loader from "../../components/Loader";
import SongTable from "../../components/SongTable";
import { usePlayer } from "../../Context/PlayerContext";
import { normalizeSong, shuffled } from "../../utils/songs";
import { btnGhost, btnPrimary } from "../../utils/ui";

const AlbumDetails = () => {
  const { id } = useParams();
  const { playQueue } = usePlayer();
  const [album, setAlbum] = useState(undefined); // undefined = loading, null = not found
  const [pick, setPick] = useState(null);

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const snap = await getDoc(doc(_DB, "music_musify", id));
        if (alive) setAlbum(snap.exists() ? { id: snap.id, ...snap.data() } : null);
      } catch (err) {
        console.log(err);
        toast.error("Could not load this album");
        if (alive) setAlbum(null);
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, [id]);

  const songs = useMemo(() => (album?.songs || []).map((s) => normalizeSong(s, album)), [album]);

  if (album === undefined) return <Loader label="Loading album…" />;
  if (album === null)
    return (
      <div className="p-10 text-center">
        <p className="text-slate-300 mb-4">This album was not found.</p>
        <Link to="/" className={btnPrimary}>Back to albums</Link>
      </div>
    );

  const details = [
    ["Description", album.description],
    ["Language", album.lang],
    ["Release date", album.daterelease],
    ["Starcast", album.starcast],
    ["Director", album.director],
    ["Tracks", songs.length],
  ];

  return (
    <section className="p-4 md:p-6">
      <article className="flex flex-col md:flex-row gap-6 bg-slate-800 rounded-lg p-5">
        <img src={album.Thumbnail} alt="" className="w-full md:w-64 aspect-square object-cover rounded-md" />
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl md:text-5xl font-extrabold">{album.title}</h1>
          <dl className="mt-4 space-y-1">
            {details
              .filter(([, v]) => v !== undefined && v !== "")
              .map(([k, v]) => (
                <div key={k} className="flex gap-2">
                  <dt className="font-semibold text-slate-400 w-28 shrink-0">{k}</dt>
                  <dd className="text-slate-100">{v}</dd>
                </div>
              ))}
          </dl>
          <div className="mt-5 flex gap-3">
            <button
              onClick={() => playQueue(songs, 0)}
              disabled={!songs.length}
              className={`${btnPrimary} inline-flex items-center gap-2`}
            >
              <FaPlay size={12} /> Play all
            </button>
            <button
              onClick={() => playQueue(shuffled(songs), 0)}
              disabled={!songs.length}
              className={`${btnGhost} inline-flex items-center gap-2`}
            >
              <MdShuffle size={18} /> Shuffle
            </button>
          </div>
        </div>
      </article>

      <div className="mt-6 bg-slate-800/60 rounded-lg">
        <h2 className="text-xl font-bold p-4 pb-2">Songs</h2>
        <SongTable songs={songs} onAddToPlaylist={setPick} />
      </div>
      {pick && <AddToPlaylistModal song={pick} onClose={() => setPick(null)} />}
    </section>
  );
};

export default AlbumDetails;

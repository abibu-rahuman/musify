import React, { useEffect, useState } from "react";
import { arrayUnion, collection, doc, getDocs, increment, updateDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import { _DB } from "../../Backend/Firebase";
import SongFields from "../../components/SongFields";
import { emptySongDraft, uploadSongDraft, validateDrafts } from "../../utils/uploadSong";
import { btnPrimary, inputCls, labelCls } from "../../utils/ui";

const AddSongs = () => {
  const [albums, setAlbums] = useState([]);
  const [albumId, setAlbumId] = useState("");
  const [drafts, setDrafts] = useState([emptySongDraft()]);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getDocs(collection(_DB, "music_musify"))
      .then((snap) => setAlbums(snap.docs.map((d) => ({ id: d.id, ...d.data() }))))
      .catch(() => toast.error("Could not load albums"));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const album = albums.find((a) => a.id === albumId);
    if (!album) return toast.error("Choose an album.");
    const problem = validateDrafts(drafts);
    if (problem) return toast.error(problem);

    setBusy(true);
    try {
      const uploaded = [];
      for (const d of drafts) uploaded.push(await uploadSongDraft(d, album.Thumbnail, setStatus));
      setStatus("Saving…");
      await updateDoc(doc(_DB, "music_musify", albumId), {
        songs: arrayUnion(...uploaded),
        albumSongsCount: increment(uploaded.length),
      });
      toast.success(`${uploaded.length} song${uploaded.length > 1 ? "s" : ""} added to ${album.title}`);
      setDrafts([emptySongDraft()]);
    } catch (err) {
      console.log(err);
      toast.error("Upload failed: " + (err.message || "unknown error"));
    } finally {
      setBusy(false);
      setStatus("");
    }
  }

  return (
    <section className="p-4 md:p-6 max-w-4xl">
      <h1 className="text-2xl font-bold mb-5">Add songs to an album</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="max-w-sm">
          <label htmlFor="album" className={labelCls}>Album</label>
          <select id="album" value={albumId} onChange={(e) => setAlbumId(e.target.value)} className={inputCls}>
            <option value="">Choose an album</option>
            {albums.map((a) => (
              <option key={a.id} value={a.id}>{a.title}</option>
            ))}
          </select>
        </div>
        <SongFields drafts={drafts} setDrafts={setDrafts} />
        <div className="flex items-center gap-4">
          <button className={btnPrimary} disabled={busy}>
            {busy ? "Uploading…" : "Upload songs"}
          </button>
          {status && <p className="text-slate-300 text-sm" role="status">{status}</p>}
        </div>
      </form>
    </section>
  );
};

export default AddSongs;

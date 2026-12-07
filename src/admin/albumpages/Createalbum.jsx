import React, { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { _DB } from "../../Backend/Firebase";
import { uploadToCloudinary } from "../../Backend/Cloudinary";
import SongFields from "../../components/SongFields";
import { useAuth } from "../../Context/AuthContext";
import { emptySongDraft, uploadSongDraft, validateDrafts } from "../../utils/uploadSong";
import { btnPrimary, inputCls, labelCls } from "../../utils/ui";

const Createalbum = () => {
  const { Authuser } = useAuth();
  const navigate = useNavigate();
  const [album, setAlbum] = useState({
    title: "",
    description: "",
    lang: "",
    daterelease: "",
    starcast: "",
    director: "",
  });
  const [cover, setCover] = useState(null);
  const [drafts, setDrafts] = useState([emptySongDraft()]);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => setAlbum({ ...album, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    if (!album.title.trim()) return toast.error("Give the album a title.");
    if (!cover) return toast.error("Choose a cover image.");
    const problem = validateDrafts(drafts);
    if (problem) return toast.error(problem);

    setBusy(true);
    try {
      setStatus("Uploading cover…");
      const Thumbnail = await uploadToCloudinary(cover, "image");

      const songs = [];
      for (const d of drafts) songs.push(await uploadSongDraft(d, Thumbnail, setStatus));

      setStatus("Saving album…");
      await addDoc(collection(_DB, "music_musify"), {
        ...album,
        title: album.title.trim(),
        Thumbnail,
        songs,
        albumSongsCount: songs.length,
        createdBy: Authuser.uid,
        createdAt: serverTimestamp(),
      });
      toast.success("Album created");
      navigate("/");
    } catch (err) {
      console.log(err);
      toast.error("Upload failed: " + (err.message || "unknown error"));
    } finally {
      setBusy(false);
      setStatus("");
    }
  }

  const field = (name, label, props = {}) => (
    <div>
      <label htmlFor={name} className={labelCls}>{label}</label>
      <input id={name} name={name} value={album[name]} onChange={handleChange} className={inputCls} {...props} />
    </div>
  );

  return (
    <section className="p-4 md:p-6 max-w-4xl">
      <h1 className="text-2xl font-bold mb-5">Create album</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          {field("title", "Album title", { placeholder: "Album or movie name", required: true })}
          {field("lang", "Language", { placeholder: "Tamil, Hindi, English…" })}
          {field("daterelease", "Release date", { type: "date" })}
          {field("starcast", "Starcast", { placeholder: "Lead actors" })}
          {field("director", "Director", { placeholder: "Director" })}
          <div>
            <label htmlFor="cover" className={labelCls}>Cover image</label>
            <input
              id="cover"
              type="file"
              accept="image/*"
              onChange={(e) => setCover(e.target.files[0] || null)}
              className="w-full text-slate-300 file:mr-3 file:px-3 file:py-2 file:rounded-md file:border-0 file:bg-slate-600 file:text-white"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="description" className={labelCls}>Description</label>
            <textarea
              id="description"
              name="description"
              value={album.description}
              onChange={handleChange}
              rows={3}
              className="w-full p-3 rounded-md bg-slate-800 border border-slate-600 text-white placeholder-slate-400 focus:border-purple-400 outline-none"
              placeholder="A line or two about the album"
            />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">Songs</h2>
          <SongFields drafts={drafts} setDrafts={setDrafts} />
        </div>

        <div className="flex items-center gap-4">
          <button className={btnPrimary} disabled={busy}>
            {busy ? "Uploading…" : "Create album"}
          </button>
          {status && <p className="text-slate-300 text-sm" role="status">{status}</p>}
        </div>
      </form>
    </section>
  );
};

export default Createalbum;

import React, { useState } from "react";
import { updateProfile } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { _Auth, _DB } from "../../Backend/Firebase";
import { uploadToCloudinary } from "../../Backend/Cloudinary";
import { useAuth } from "../../Context/AuthContext";
import { btnPrimary } from "../../utils/ui";

const Uploadphoto = () => {
  const { Authuser, profile, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);

  function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!photo) return toast.error("Choose a photo first");
    setBusy(true);
    try {
      const photoURL = await uploadToCloudinary(photo, "image");
      await updateProfile(_Auth.currentUser, { photoURL });
      if (profile) await updateDoc(doc(_DB, "user_profile", Authuser.uid), { photoURL });
      await refreshUser();
      toast.success("Photo updated");
      navigate("/profile");
    } catch (err) {
      console.log(err);
      toast.error("Upload failed: " + (err.message || "unknown error"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="p-4 md:p-6 flex justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-slate-800 rounded-lg p-6 space-y-4">
        <h1 className="text-2xl font-bold">Upload photo</h1>
        <img
          src={preview || Authuser?.photoURL}
          alt="Profile preview"
          className="w-36 h-36 rounded-full object-cover mx-auto"
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          aria-label="Choose a photo"
          className="w-full text-slate-300 file:mr-3 file:px-3 file:py-2 file:rounded-md file:border-0 file:bg-slate-600 file:text-white"
        />
        <button className={`${btnPrimary} w-full`} disabled={busy}>
          {busy ? "Uploading…" : "Save photo"}
        </button>
      </form>
    </section>
  );
};

export default Uploadphoto;

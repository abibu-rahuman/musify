import React, { useState } from "react";
import { updateProfile } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import { _Auth, _DB } from "../../Backend/Firebase";
import { useAuth } from "../../Context/AuthContext";
import { btnPrimary, inputCls, labelCls } from "../../utils/ui";

const Settings = () => {
  const { Authuser, profile, refreshUser } = useAuth();
  const [name, setName] = useState(Authuser?.displayName || "");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return toast.error("Display name cannot be empty");
    setBusy(true);
    try {
      await updateProfile(_Auth.currentUser, { displayName: name.trim() });
      if (profile) await updateDoc(doc(_DB, "user_profile", Authuser.uid), { displayName: name.trim() });
      await refreshUser();
      toast.success("Settings saved");
    } catch (err) {
      toast.error("Could not save settings");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="p-4 md:p-6 flex justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-slate-800 rounded-lg p-6 space-y-4">
        <h1 className="text-2xl font-bold">Settings</h1>
        <div>
          <label htmlFor="displayName" className={labelCls}>Display name</label>
          <input id="displayName" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
        </div>
        <div>
          <p className={labelCls}>Email</p>
          <p className="text-slate-300">{Authuser?.email}</p>
        </div>
        <button className={btnPrimary} disabled={busy}>
          {busy ? "Saving…" : "Save settings"}
        </button>
      </form>
    </section>
  );
};

export default Settings;

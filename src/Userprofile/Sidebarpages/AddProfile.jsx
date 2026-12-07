import React, { useEffect, useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { _DB } from "../../Backend/Firebase";
import { useAuth } from "../../Context/AuthContext";
import { btnPrimary, inputCls, labelCls } from "../../utils/ui";

const blank = { firstname: "", lastname: "", dob: "", age: "", gender: "", address: "", language: "" };

function ageFromDob(dob) {
  if (!dob) return "";
  const b = new Date(dob);
  const now = new Date();
  let age = now.getFullYear() - b.getFullYear();
  const m = now.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < b.getDate())) age--;
  return age >= 0 ? String(age) : "";
}

const AddProfile = () => {
  const { Authuser, profile } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(blank);
  const [busy, setBusy] = useState(false);

  // Pre-fill with what is already saved
  useEffect(() => {
    if (profile) {
      setData({ ...blank, ...Object.fromEntries(Object.keys(blank).map((k) => [k, profile[k] ?? ""])) });
    }
  }, [profile]);

  function handleChange(e) {
    const { name, value } = e.target;
    setData((d) => ({ ...d, [name]: value, ...(name === "dob" ? { age: ageFromDob(value) } : {}) }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await setDoc(
        doc(_DB, "user_profile", Authuser.uid),
        {
          ...data,
          uid: Authuser.uid,
          email: Authuser.email,
          displayName: Authuser.displayName || "",
          photoURL: Authuser.photoURL || "",
          // role is only set on first save, so saving never demotes an admin
          ...(profile ? {} : { role: "user" }),
        },
        { merge: true }
      );
      toast.success("Profile saved");
      navigate("/profile");
    } catch (err) {
      console.log(err);
      toast.error("Could not save your profile");
    } finally {
      setBusy(false);
    }
  }

  const input = (name, label, props = {}) => (
    <div>
      <label htmlFor={name} className={labelCls}>{label}</label>
      <input id={name} name={name} value={data[name]} onChange={handleChange} className={inputCls} {...props} />
    </div>
  );

  return (
    <section className="p-4 md:p-6 flex justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-3xl bg-slate-800 rounded-lg p-6 space-y-4">
        <h1 className="text-2xl font-bold">{profile ? "Update profile" : "Add profile"}</h1>
        <div className="grid sm:grid-cols-2 gap-4">
          {input("firstname", "First name", { placeholder: "First name" })}
          {input("lastname", "Last name", { placeholder: "Last name" })}
          {input("dob", "Date of birth", { type: "date" })}
          {input("age", "Age", { type: "number", min: 0, placeholder: "Calculated from date of birth" })}
          {input("language", "Preferred language", { placeholder: "Preferred language" })}
          <fieldset>
            <legend className={labelCls}>Gender</legend>
            <div className="flex gap-4 h-11 items-center">
              {["Male", "Female", "Others"].map((g) => (
                <label key={g} className="flex items-center gap-2">
                  <input type="radio" name="gender" value={g} checked={data.gender === g} onChange={handleChange} />
                  {g}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div>
          <label htmlFor="address" className={labelCls}>Address</label>
          <textarea
            id="address"
            name="address"
            value={data.address}
            onChange={handleChange}
            rows={3}
            className="w-full p-3 rounded-md bg-slate-800 border border-slate-600 text-white focus:border-purple-400 outline-none"
          />
        </div>
        <button className={btnPrimary} disabled={busy}>
          {busy ? "Saving…" : "Save profile"}
        </button>
      </form>
    </section>
  );
};

export default AddProfile;

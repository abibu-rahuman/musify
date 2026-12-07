import React, { useState } from "react";
import { createUserWithEmailAndPassword, sendEmailVerification, signOut, updateProfile } from "firebase/auth";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";
import { _Auth } from "../Backend/Firebase";
import AuthCard from "../components/AuthCard";
import PasswordInput from "../components/PasswordInput";
import { btnPrimary, inputCls, labelCls } from "../utils/ui";

const Register = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({ username: "", useremail: "", userpassword: "", userconfirmpassword: "" });
  const [busy, setBusy] = useState(false);
  const { username, useremail, userpassword, userconfirmpassword } = data;

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    if (userpassword.length < 6) return toast.error("Password must be at least 6 characters");
    if (userpassword !== userconfirmpassword) return toast.error("Passwords do not match");

    setBusy(true);
    try {
      const { user } = await createUserWithEmailAndPassword(_Auth, useremail, userpassword);
      await updateProfile(user, {
        displayName: username.trim(),
        photoURL: `https://ui-avatars.com/api/?background=7c3aed&color=fff&name=${encodeURIComponent(username.trim())}`,
      });
      await sendEmailVerification(user);
      await signOut(_Auth);
      toast.success(`Verification link sent to ${useremail}. Verify, then log in.`, { duration: 6000 });
      navigate("/Login");
    } catch (err) {
      toast.error("Registration failed: " + (err.code || err.message));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthCard title="Create account">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="username" className={labelCls}>Username</label>
          <input id="username" name="username" value={username} onChange={handleChange} placeholder="Your name" className={inputCls} required />
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>Email</label>
          <input id="email" type="email" name="useremail" value={useremail} onChange={handleChange} placeholder="you@example.com" className={inputCls} required />
        </div>
        <div>
          <label htmlFor="password" className={labelCls}>Password</label>
          <PasswordInput id="password" name="userpassword" value={userpassword} onChange={handleChange} placeholder="At least 6 characters" />
        </div>
        <div>
          <label htmlFor="confirm" className={labelCls}>Confirm password</label>
          <PasswordInput id="confirm" name="userconfirmpassword" value={userconfirmpassword} onChange={handleChange} placeholder="Repeat your password" />
        </div>
        <button className={`${btnPrimary} w-full h-11`} disabled={busy}>
          {busy ? "Creating account…" : "Create account"}
        </button>
        <p className="text-center text-slate-300 text-sm">
          Already have an account?{" "}
          <NavLink to="/Login" className="text-purple-300 hover:underline">Log in</NavLink>
        </p>
      </form>
    </AuthCard>
  );
};

export default Register;

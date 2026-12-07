import React, { useState } from "react";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";
import { _Auth } from "../Backend/Firebase";
import AuthCard from "../components/AuthCard";
import PasswordInput from "../components/PasswordInput";
import { btnPrimary, inputCls, labelCls } from "../utils/ui";

const Login = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({ useremail: "", userpassword: "" });
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const cred = await signInWithEmailAndPassword(_Auth, data.useremail, data.userpassword);
      if (!cred.user.emailVerified) {
        await signOut(_Auth);
        toast.error("Please verify your email first. Check your inbox for the link.");
        return;
      }
      toast.success("Login successful");
      navigate("/");
    } catch (err) {
      toast.error("Login failed: " + (err.code || err.message));
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthCard title="Log in">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className={labelCls}>Email</label>
          <input
            id="email"
            type="email"
            name="useremail"
            value={data.useremail}
            onChange={handleChange}
            placeholder="you@example.com"
            className={inputCls}
            required
          />
        </div>
        <div>
          <label htmlFor="password" className={labelCls}>Password</label>
          <PasswordInput
            id="password"
            name="userpassword"
            value={data.userpassword}
            onChange={handleChange}
            placeholder="Your password"
          />
        </div>
        <div className="text-right text-sm">
          <NavLink to="/resetpassword" className="text-purple-300 hover:underline">
            Forgot password?
          </NavLink>
        </div>
        <button className={`${btnPrimary} w-full h-11`} disabled={busy}>
          {busy ? "Logging in…" : "Log in"}
        </button>
        <p className="text-center text-slate-300 text-sm">
          New to MusiFy?{" "}
          <NavLink to="/Register" className="text-purple-300 hover:underline">
            Create an account
          </NavLink>
        </p>
      </form>
    </AuthCard>
  );
};

export default Login;

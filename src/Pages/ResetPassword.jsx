import React, { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";
import { _Auth } from "../Backend/Firebase";
import AuthCard from "../components/AuthCard";
import { btnPrimary, inputCls, labelCls } from "../utils/ui";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await sendPasswordResetEmail(_Auth, email);
      toast.success(`Reset link sent to ${email}`);
      navigate("/Login");
    } catch (err) {
      toast.error(err.code || err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthCard title="Reset password">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className={labelCls}>Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputCls} required />
        </div>
        <button className={`${btnPrimary} w-full h-11`} disabled={busy}>
          {busy ? "Sending…" : "Send reset link"}
        </button>
        <p className="text-center text-sm">
          <NavLink to="/Login" className="text-purple-300 hover:underline">Back to login</NavLink>
        </p>
      </form>
    </AuthCard>
  );
};

export default ResetPassword;

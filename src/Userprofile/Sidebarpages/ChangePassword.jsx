import React, { useState } from "react";
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from "firebase/auth";
import toast from "react-hot-toast";
import { _Auth } from "../../Backend/Firebase";
import PasswordInput from "../../components/PasswordInput";
import { btnPrimary, labelCls } from "../../utils/ui";

const ChangePassword = () => {
  const [data, setData] = useState({ current: "", next: "", confirm: "" });
  const [busy, setBusy] = useState(false);
  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    if (data.next.length < 6) return toast.error("New password must be at least 6 characters");
    if (data.next !== data.confirm) return toast.error("New passwords do not match");
    setBusy(true);
    try {
      const user = _Auth.currentUser;
      await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, data.current));
      await updatePassword(user, data.next);
      toast.success("Password changed");
      setData({ current: "", next: "", confirm: "" });
    } catch (err) {
      toast.error(
        err.code === "auth/invalid-credential" || err.code === "auth/wrong-password"
          ? "Your current password is incorrect"
          : "Could not change password: " + (err.code || err.message)
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="p-4 md:p-6 flex justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-slate-800 rounded-lg p-6 space-y-4">
        <h1 className="text-2xl font-bold">Change password</h1>
        <div>
          <label htmlFor="current" className={labelCls}>Current password</label>
          <PasswordInput id="current" name="current" value={data.current} onChange={handleChange} placeholder="Current password" />
        </div>
        <div>
          <label htmlFor="next" className={labelCls}>New password</label>
          <PasswordInput id="next" name="next" value={data.next} onChange={handleChange} placeholder="At least 6 characters" />
        </div>
        <div>
          <label htmlFor="confirm" className={labelCls}>Confirm new password</label>
          <PasswordInput id="confirm" name="confirm" value={data.confirm} onChange={handleChange} placeholder="Repeat new password" />
        </div>
        <button className={btnPrimary} disabled={busy}>
          {busy ? "Saving…" : "Change password"}
        </button>
      </form>
    </section>
  );
};

export default ChangePassword;

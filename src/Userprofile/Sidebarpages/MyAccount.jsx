import React from "react";
import { LuUserRoundX } from "react-icons/lu";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import { btnPrimary } from "../../utils/ui";

const Row = ({ label, value }) => (
  <div className="border border-slate-600 rounded-md px-3 py-2">
    <dt className="text-sm text-slate-400">{label}</dt>
    <dd className="text-lg font-semibold">{value || "—"}</dd>
  </div>
);

const MyAccount = () => {
  const { Authuser, profile } = useAuth();

  return (
    <section className="p-4 md:p-6 flex justify-center">
      <div className="w-full max-w-3xl bg-slate-800 rounded-lg p-6">
        <header className="flex items-center gap-4 mb-6">
          <img src={Authuser?.photoURL} alt="" className="w-20 h-20 rounded-full object-cover" />
          <div className="min-w-0">
            <h1 className="text-2xl font-bold truncate">{Authuser?.displayName}</h1>
            <p className="text-slate-400 truncate">{Authuser?.email}</p>
          </div>
        </header>

        {profile ? (
          <>
            <dl className="grid sm:grid-cols-2 gap-3">
              <Row label="Full name" value={`${profile.firstname || ""} ${profile.lastname || ""}`.trim()} />
              <Row label="Date of birth" value={profile.dob} />
              <Row label="Age" value={profile.age} />
              <Row label="Gender" value={profile.gender} />
              <Row label="Language" value={profile.language} />
              <Row label="Role" value={profile.role} />
              <div className="sm:col-span-2">
                <Row label="Address" value={profile.address} />
              </div>
            </dl>
            <NavLink to="/profile/addprofile" className={`${btnPrimary} inline-block mt-6`}>
              Update profile
            </NavLink>
          </>
        ) : (
          <div className="text-center py-6">
            <LuUserRoundX className="text-slate-500 mx-auto" size={96} />
            <p className="text-lg mt-3 mb-4">Your profile details are empty.</p>
            <NavLink to="/profile/addprofile" className={btnPrimary}>
              Add profile
            </NavLink>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyAccount;

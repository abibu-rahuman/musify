import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import React, { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { _Auth, _DB } from "../Backend/Firebase";

export const myGarage = createContext();
export const useAuth = () => useContext(myGarage);

const AuthContext = ({ children }) => {
  const [Authuser, setAuthuser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [, setVersion] = useState(0);

  // Only email-verified users count as logged in.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(_Auth, (userinfo) => {
      setAuthuser(userinfo?.emailVerified ? userinfo : null);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // One live listener for the user's profile document (role, name, etc).
  useEffect(() => {
    if (!Authuser?.uid) {
      setProfile(null);
      setProfileLoading(false);
      return;
    }
    setProfileLoading(true);
    const unsubscribe = onSnapshot(
      doc(_DB, "user_profile", Authuser.uid),
      (snap) => {
        setProfile(snap.exists() ? snap.data() : null);
        setProfileLoading(false);
      },
      () => {
        setProfile(null);
        setProfileLoading(false);
      }
    );
    return () => unsubscribe();
  }, [Authuser?.uid]);

  async function logout() {
    await signOut(_Auth);
    setAuthuser(null);
    setProfile(null);
    toast.success("Logged out");
  }

  // Call after updateProfile() so name/photo changes show up immediately.
  async function refreshUser() {
    if (_Auth.currentUser) {
      await _Auth.currentUser.reload();
      setAuthuser(_Auth.currentUser);
      setVersion((v) => v + 1);
    }
  }

  const isAdmin = profile?.role === "admin";

  return (
    <myGarage.Provider
      value={{ Authuser, profile, isAdmin, authLoading, profileLoading, logout, refreshUser }}
    >
      {children}
    </myGarage.Provider>
  );
};

export default AuthContext;

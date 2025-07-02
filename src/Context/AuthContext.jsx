import { onAuthStateChanged, signOut } from 'firebase/auth';
import React, { createContext, useState, useEffect } from 'react';
import { _Auth } from '../Backend/Firebase';
import toast from 'react-hot-toast';

export const myGarage = createContext();

const AuthContext = ({ children }) => {
  const [songs, setSongs] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(null);
  const [Authuser, setAuthuser] = useState(null);

  async function logout() {
    await signOut(_Auth);
    setAuthuser(null);
    window.location.assign('/Login');
    toast.success('Logged out successfully');
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(_Auth, (userinfo) => {
      if (userinfo?.emailVerified) {
        setAuthuser(userinfo);
      } else {
        setAuthuser(null);
      }
    });

    return () => unsubscribe(); // cleanup
  }, []);

  return (
    <myGarage.Provider
      value={{
        Authuser,
        logout,
        songs,
        setSongs,
        isPlaying,
        setIsPlaying,
        currentSongIndex,
        setCurrentSongIndex,
      }}
    >
      {children}
    </myGarage.Provider>
  );
};

export default AuthContext;

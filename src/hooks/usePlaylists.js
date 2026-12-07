import { addDoc, collection, onSnapshot, query, serverTimestamp, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { _DB } from "../Backend/Firebase";
import { useAuth } from "../Context/AuthContext";

// Live list of the signed-in user's playlists.
export function usePlaylists() {
  const { Authuser } = useAuth();
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!Authuser?.uid) {
      setPlaylists([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const q = query(collection(_DB, "playlists"), where("ownerId", "==", Authuser.uid));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const t = (p) => p.createdAt?.seconds ?? 9e12; // pending server timestamp = newest
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => t(b) - t(a));
        setPlaylists(list);
        setLoading(false);
      },
      (err) => {
        console.log(err);
        toast.error("Could not load playlists");
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, [Authuser?.uid]);

  return { playlists, loading };
}

export async function createPlaylist(ownerId, name, description = "", songs = []) {
  const ref = await addDoc(collection(_DB, "playlists"), {
    ownerId,
    name,
    description,
    songs,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

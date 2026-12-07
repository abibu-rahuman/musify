import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const PlayerContext = createContext(null);
export const usePlayer = () => useContext(PlayerContext);

export const PlayerProvider = ({ children }) => {
  const audioRef = useRef(null);
  if (!audioRef.current) audioRef.current = new Audio();

  const [queue, setQueue] = useState([]);
  const [index, setIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState("off");
  const [playbackError, setPlaybackError] = useState("");

  // Audio event handlers always read the newest queue and player settings.
  const latest = useRef({ queue, index, shuffle, repeat });
  latest.current = { queue, index, shuffle, repeat };
  const nextRef = useRef(() => {});

  const currentSong = index >= 0 ? queue[index] || null : null;

  const startSong = useCallback((song) => {
    const audio = audioRef.current;
    if (!song?.url) {
      setPlaybackError("This song does not have a playable audio URL.");
      setIsPlaying(false);
      return;
    }
    setPlaybackError("");
    setCurrentTime(0);
    setDuration(0);
    audio.src = song.url;
    audio.load();
    audio.play().catch((error) => {
      setIsPlaying(false);
      setPlaybackError(
        error?.name === "NotAllowedError"
          ? "Playback was blocked by your browser. Press Play to try again."
          : "Unable to play this audio file. Check the song URL or upload."
      );
    });
  }, []);

  const playQueue = useCallback((songs, startIndex = 0) => {
    if (!Array.isArray(songs) || songs.length === 0) return;
    const safeIndex = Math.min(Math.max(0, startIndex), songs.length - 1);
    setQueue(songs);
    setIndex(safeIndex);
    startSong(songs[safeIndex]);
  }, [startSong]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio.src) {
      const song = latest.current.queue[latest.current.index];
      if (song) startSong(song);
      return;
    }
    if (audio.paused) {
      audio.play().catch(() => setPlaybackError("Unable to resume playback."));
    } else {
      audio.pause();
    }
  }, [startSong]);

  const playSong = useCallback((songs, songIndex) => {
    const song = songs?.[songIndex];
    if (!song) return;
    const activeSong = latest.current.queue[latest.current.index];
    if (activeSong?.id && activeSong.id === song.id) {
      toggle();
    } else {
      playQueue(songs, songIndex);
    }
  }, [playQueue, toggle]);

  const addToQueue = useCallback((song) => {
    if (!song?.url) return;
    const current = latest.current.queue;
    if (current.length === 0) {
      playQueue([song], 0);
      return;
    }
    setQueue((items) => [...items, song]);
  }, [playQueue]);

  const next = useCallback((automatic = false) => {
    const { queue: songs, index: currentIndex, shuffle: isShuffle, repeat: repeatMode } = latest.current;
    const audio = audioRef.current;
    if (!songs.length) return;

    if (automatic && repeatMode === "one") {
      audio.currentTime = 0;
      audio.play().catch(() => setPlaybackError("Unable to replay this song."));
      return;
    }

    let nextIndex;
    if (isShuffle && songs.length > 1) {
      // Pick from all other indices without a retry loop.
      const offset = 1 + Math.floor(Math.random() * (songs.length - 1));
      nextIndex = (currentIndex + offset) % songs.length;
    } else {
      nextIndex = currentIndex + 1;
    }

    if (nextIndex >= songs.length) {
      if (automatic && repeatMode !== "all") {
        audio.pause();
        audio.currentTime = 0;
        return;
      }
      nextIndex = 0;
    }
    setIndex(nextIndex);
    startSong(songs[nextIndex]);
  }, [startSong]);

  const prev = useCallback(() => {
    const { queue: songs, index: currentIndex } = latest.current;
    const audio = audioRef.current;
    if (!songs.length) return;
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    const previousIndex = currentIndex <= 0 ? songs.length - 1 : currentIndex - 1;
    setIndex(previousIndex);
    startSong(songs[previousIndex]);
  }, [startSong]);

  nextRef.current = next;

  const seek = useCallback((time) => {
    const audio = audioRef.current;
    if (!Number.isFinite(time) || !Number.isFinite(audio.duration)) return;
    audio.currentTime = Math.max(0, Math.min(time, audio.duration));
    setCurrentTime(audio.currentTime);
  }, []);

  const setVolume = useCallback((value) => {
    const safeVolume = Math.max(0, Math.min(1, Number(value) || 0));
    audioRef.current.volume = safeVolume;
    setVolumeState(safeVolume);
  }, []);

  const toggleShuffle = useCallback(() => setShuffle((value) => !value), []);
  const cycleRepeat = useCallback(() => {
    setRepeat((value) => value === "off" ? "all" : value === "all" ? "one" : "off");
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = 0.8;

    const onPlay = () => { setIsPlaying(true); setPlaybackError(""); };
    const onPause = () => setIsPlaying(false);
    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onMeta = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onEnded = () => nextRef.current(true);
    const onError = () => {
      if (audio.src) {
        setIsPlaying(false);
        setPlaybackError("The audio file could not be loaded. Verify its Cloudinary URL.");
      }
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("durationchange", onMeta);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("durationchange", onMeta);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
  }, []);

  useEffect(() => {
    if (!("mediaSession" in navigator) || !currentSong) return;
    try {
      if ("MediaMetadata" in window) {
        navigator.mediaSession.metadata = new window.MediaMetadata({
          title: currentSong.title || "Unknown track",
          artist: currentSong.singer || "Unknown artist",
          album: currentSong.albumTitle || "MusiFy",
          artwork: currentSong.thumbnail ? [{ src: currentSong.thumbnail }] : [],
        });
      }
      const handlers = {
        play: () => audioRef.current.play().catch(() => {}),
        pause: () => audioRef.current.pause(),
        nexttrack: () => nextRef.current(false),
        previoustrack: prev,
      };
      Object.entries(handlers).forEach(([action, handler]) => {
        try { navigator.mediaSession.setActionHandler(action, handler); } catch { /* Unsupported action */ }
      });
    } catch {
      // Media Session is an optional browser enhancement.
    }
  }, [currentSong, prev]);

  return (
    <PlayerContext.Provider value={{
      queue, index, currentSong, isPlaying, currentTime, duration,
      volume, shuffle, repeat, playbackError,
      playQueue, playSong, toggle, next: () => next(false), prev,
      seek, setVolume, toggleShuffle, cycleRepeat, addToQueue,
    }}>
      {children}
    </PlayerContext.Provider>
  );
};

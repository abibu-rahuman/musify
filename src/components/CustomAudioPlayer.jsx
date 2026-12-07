import React, { useState } from "react";
import { FaPause, FaPlay, FaStepBackward, FaStepForward } from "react-icons/fa";
import { MdPlaylistAdd, MdRepeat, MdRepeatOne, MdShuffle, MdVolumeOff, MdVolumeUp } from "react-icons/md";
import { usePlayer } from "../Context/PlayerContext";
import { formatTime } from "../utils/songs";
import AddToPlaylistModal from "./AddToPlaylistModal";

const CustomAudioPlayer = () => {
  const p = usePlayer();
  const [pick, setPick] = useState(null);
  const s = p.currentSong;
  if (!s) return null;

  const iconBtn = (active) =>
    `p-2 rounded-full hover:bg-slate-800 ${active ? "text-purple-400" : "text-slate-300"}`;

  return (
    <>
      <div className="fixed bottom-0 inset-x-0 z-40 bg-slate-950 border-t border-slate-700 px-3 md:px-6 py-2">
        <div className="flex items-center gap-3 md:gap-6">
          {/* Now playing */}
          <div className="flex items-center gap-3 w-1/3 min-w-0">
            {s.thumbnail && <img src={s.thumbnail} alt="" className="w-12 h-12 rounded object-cover shrink-0" />}
            <div className="min-w-0">
              <p className="font-semibold truncate">{s.title}</p>
              <p className="text-xs text-slate-400 truncate">{s.singer}</p>
            </div>
            <button
              onClick={() => setPick(s)}
              aria-label="Add current song to a playlist"
              title="Add to playlist"
              className={`${iconBtn(false)} hidden sm:block`}
            >
              <MdPlaylistAdd size={22} />
            </button>
          </div>

          {/* Controls + progress */}
          <div className="flex-1 flex flex-col items-center gap-1 min-w-0">
            <div className="flex items-center gap-1 md:gap-3">
              <button onClick={p.toggleShuffle} aria-label="Shuffle" aria-pressed={p.shuffle} className={iconBtn(p.shuffle)}>
                <MdShuffle size={20} />
              </button>
              <button onClick={p.prev} aria-label="Previous song" className={iconBtn(false)}>
                <FaStepBackward />
              </button>
              <button
                onClick={p.toggle}
                aria-label={p.isPlaying ? "Pause" : "Play"}
                className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center hover:scale-105 transition-transform"
              >
                {p.isPlaying ? <FaPause /> : <FaPlay className="ml-0.5" />}
              </button>
              <button onClick={p.next} aria-label="Next song" className={iconBtn(false)}>
                <FaStepForward />
              </button>
              <button
                onClick={p.cycleRepeat}
                aria-label={`Repeat: ${p.repeat}`}
                className={iconBtn(p.repeat !== "off")}
              >
                {p.repeat === "one" ? <MdRepeatOne size={20} /> : <MdRepeat size={20} />}
              </button>
            </div>
            {p.playbackError && (
              <p role="status" className="text-xs text-amber-300 text-center max-w-xl truncate">
                {p.playbackError}
              </p>
            )}
            <div className="flex items-center gap-2 w-full max-w-xl text-xs text-slate-400">
              <span className="w-10 text-right tabular-nums">{formatTime(p.currentTime)}</span>
              <input
                type="range"
                min="0"
                max={p.duration || 0}
                step="0.1"
                value={Math.min(p.currentTime, p.duration || 0)}
                onChange={(e) => p.seek(Number(e.target.value))}
                aria-label="Seek"
                disabled={!p.duration}
                className="flex-1 accent-purple-500 disabled:opacity-40"
              />
              <span className="w-10 tabular-nums">{formatTime(p.duration)}</span>
            </div>
          </div>

          {/* Volume */}
          <div className="hidden md:flex w-1/3 justify-end items-center gap-2 text-slate-300">
            <button
              onClick={() => p.setVolume(p.volume === 0 ? 0.8 : 0)}
              aria-label={p.volume === 0 ? "Unmute" : "Mute"}
              className={iconBtn(false)}
            >
              {p.volume === 0 ? <MdVolumeOff size={20} /> : <MdVolumeUp size={20} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={p.volume}
              onChange={(e) => p.setVolume(Number(e.target.value))}
              aria-label="Volume"
              className="w-28 accent-purple-500"
            />
          </div>
        </div>
      </div>
      {pick && <AddToPlaylistModal song={pick} onClose={() => setPick(null)} />}
    </>
  );
};

export default CustomAudioPlayer;

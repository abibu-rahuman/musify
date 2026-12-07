import React from "react";
import { MdDeleteOutline } from "react-icons/md";
import { emptySongDraft } from "../utils/uploadSong";
import { btnGhost, inputCls, labelCls } from "../utils/ui";

// A repeatable group of song inputs used when creating an album or adding songs to one.
const SongFields = ({ drafts, setDrafts }) => {
  const update = (key, patch) =>
    setDrafts((list) => list.map((d) => (d.key === key ? { ...d, ...patch } : d)));
  const remove = (key) => setDrafts((list) => list.filter((d) => d.key !== key));

  return (
    <div className="space-y-4">
      {drafts.map((d, i) => (
        <fieldset key={d.key} className="border border-slate-600 rounded-lg p-4 bg-slate-800/60">
          <legend className="px-2 font-semibold text-slate-200">Song {i + 1}</legend>
          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className={labelCls}>Title</label>
              <input
                className={inputCls}
                value={d.songTitle}
                onChange={(e) => update(d.key, { songTitle: e.target.value })}
                placeholder="Song title"
              />
            </div>
            <div>
              <label className={labelCls}>Singers</label>
              <input
                className={inputCls}
                value={d.songSingers}
                onChange={(e) => update(d.key, { songSingers: e.target.value })}
                placeholder="Singer names"
              />
            </div>
            <div>
              <label className={labelCls}>Music director</label>
              <input
                className={inputCls}
                value={d.songMusicDirectors}
                onChange={(e) => update(d.key, { songMusicDirectors: e.target.value })}
                placeholder="Music director"
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Audio file</label>
              <input
                type="file"
                accept="audio/*"
                onChange={(e) => update(d.key, { audioFile: e.target.files[0] || null })}
                className="w-full text-slate-300 file:mr-3 file:px-3 file:py-2 file:rounded-md file:border-0 file:bg-slate-600 file:text-white"
              />
            </div>
            <div>
              <label className={labelCls}>Thumbnail (optional)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => update(d.key, { thumbFile: e.target.files[0] || null })}
                className="w-full text-slate-300 file:mr-3 file:px-3 file:py-2 file:rounded-md file:border-0 file:bg-slate-600 file:text-white"
              />
            </div>
          </div>
          {drafts.length > 1 && (
            <button
              type="button"
              onClick={() => remove(d.key)}
              className="mt-3 inline-flex items-center gap-1 text-sm text-slate-400 hover:text-red-400"
            >
              <MdDeleteOutline /> Remove song
            </button>
          )}
        </fieldset>
      ))}
      <button type="button" onClick={() => setDrafts((l) => [...l, emptySongDraft()])} className={btnGhost}>
        Add another song
      </button>
    </div>
  );
};

export default SongFields;

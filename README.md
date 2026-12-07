# MusiFy — Music Streaming Web App

MusiFy is a React application for browsing albums, playing songs, managing playlists and uploading music. It uses Firebase Authentication + Firestore for accounts and data, and Cloudinary for audio and image uploads.

## Features

- Email/password registration, email verification, login and password reset
- Album browsing, search and album details
- Song play buttons in album and playlist tables
- Persistent bottom audio player with play/pause, previous/next, progress seeking, volume, shuffle and repeat
- Queue management and add-to-playlist controls
- Create, rename and delete playlists; add and remove tracks
- Admin pages to create albums, upload songs, add tracks and manage albums
- User profile, profile photo and password settings
- Browser media-session controls where supported

## Requirements

- Node.js **20.19+** or **22.12+**
- npm
- A Firebase project with Authentication and Cloud Firestore enabled
- A Cloudinary account with an unsigned upload preset

## Install and run

Open a terminal in the `musify` project directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

Create a production build with:

```bash
npm run build
npm run preview
```

`node_modules` is intentionally not included in this source archive. `npm install` downloads the exact top-level dependency versions declared in `package.json` and creates a local lockfile for your machine.

## Firebase setup

The starter project currently uses the Firebase web configuration in `src/Backend/Firebase.js`.

1. Open the Firebase console for the configured project, or replace the configuration with your own Firebase project's web app configuration.
2. In **Authentication → Sign-in method**, enable **Email/Password**.
3. Create a **Cloud Firestore** database.
4. Publish the rules from `firestore.rules`.
5. Register through the app and verify the email address before logging in.

### Make an account an admin

After registering and creating a profile, an administrator must change that user's `role` field to `admin` in the `user_profile/{uid}` document in Firestore. Do not expose admin-role editing in the client. The Firestore rules prevent users from changing their own role.

## Cloudinary setup

The starter project currently uses cloud name `dywid23ou` and upload preset `music_musify` in `src/Backend/Cloudinary.js`.

1. In Cloudinary, open **Settings → Upload → Upload presets**.
2. Create or select the `music_musify` preset.
3. Set the preset to **Unsigned**.
4. Confirm image uploads are enabled and audio uploads are allowed through Cloudinary's `video` resource type.

If you use your own Cloudinary account, update `CLOUD_NAME` and `UPLOAD_PRESET` in `src/Backend/Cloudinary.js`.

## Firestore collections

| Collection | Purpose |
| --- | --- |
| `music_musify` | Albums and their embedded song records |
| `user_profile` | User profile details and role |
| `playlists` | Private user playlists |

Album documents use fields such as `title`, `Thumbnail`, `description`, `lang`, `daterelease`, `starcast`, `director` and `songs`. Song records include `songTitle`, `songSingers`, `songMusicDirectors`, `songThumbnail`, `url`, `duration` and `size`.

## Playback notes

- The player can play only tracks with a valid, publicly accessible audio URL in the song's `url` field.
- Admin uploads send audio to Cloudinary's `video` upload endpoint and store the resulting secure URL in Firestore.
- Existing albums with valid Cloudinary audio URLs should work without re-uploading.
- Browser autoplay policies may require the user to press Play after opening the app.
- Deleting an album in Firestore does not delete its Cloudinary assets. Remove unused assets separately in the Cloudinary dashboard.

## Project structure

```text
src/
  Backend/          Firebase and Cloudinary setup
  Context/          Authentication and audio player contexts
  components/       Player bar, song table, playlist modal and shared UI
  hooks/            Playlist data hook
  Pages/            Login, registration and password reset
  AlbumLandingPage/ Album list and details
  Playlist/         Playlist list and details
  admin/            Album and song management
  Userprofile/      Profile pages and settings
  Routes/           Application routes
  utils/            Song formatting and upload helpers
```

## Troubleshooting

- **No songs appear:** confirm that the album document has a `songs` array.
- **Play button does not play:** verify the song's `url` opens directly in a browser and is an audio-compatible Cloudinary URL.
- **Upload fails:** check the Cloudinary cloud name, unsigned preset and upload permissions.
- **Login fails after registration:** verify the email address first.
- **Permission denied:** publish `firestore.rules` and check the user's profile document and role.
- **Dependency install fails:** use a supported Node.js version and run `npm install` from the folder containing `package.json`.

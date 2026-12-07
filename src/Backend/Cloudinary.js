// Unsigned uploads. In Cloudinary: Settings -> Upload -> Upload presets,
// make sure the preset "music_musify" is set to "Unsigned".
export const CLOUD_NAME = "dywid23ou";
export const UPLOAD_PRESET = "music_musify";

// resourceType: "image" for pictures, "video" for audio files (Cloudinary stores audio under "video")
export function uploadToCloudinary(file, resourceType = "image", onProgress) {
  return new Promise((resolve, reject) => {
    const form = new FormData();
    form.append("file", file);
    form.append("upload_preset", UPLOAD_PRESET);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resourceType}/upload`);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      try {
        const res = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300) resolve(res.secure_url);
        else reject(new Error(res?.error?.message || "Upload failed"));
      } catch (err) {
        reject(err);
      }
    };
    xhr.onerror = () => reject(new Error("Network error during upload"));
    xhr.send(form);
  });
}

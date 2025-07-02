import { updateProfile } from "firebase/auth";
import React, { useContext, useState } from "react";
import { myGarage } from "../../Context/AuthContext";

const Uploadphoto = () => {
  let { Authuser } = useContext(myGarage);
  let [photo, setPhoto] = useState();
  let [photopreview, setPhotopreview] = useState();
  function handlechangefile(e) {
    let file = e.target.files[0];
    setPhoto(file);

    let data = URL.createObjectURL(file);
    setPhotopreview(data);
  }
  async function handlesubmit(d) {
    d.preventDefault();

    let data = new FormData();
    data.append("file", photo);
    data.append("upload_preset", "music_musify");
    data.append("cloud_name", "dywid23ou");
    let res = await fetch(
      "https://api.cloudinary.com/v1_1/dywid23ou/image/upload",
      {
        method: "POST",
        body: data,
      }
    );
    let result = await res.json();
    let imageUrl = result.url;

    await updateProfile(Authuser, {
      photoURL: imageUrl,
    });

    window.location.assign("/");
  }
  return (
    <section className="h-[calc(100vh-70px)] w-full bg-slate-800 flex flex-col justify-center items-center">
      <header>
        <h1 className="text-3xl text-purple-300 font-bold tracking-wideer mt-8">
          Upload Photo
        </h1>
      </header>
      <main>
        <form
          className="w-[400px]  bg-slate-900 border-b-2 mt-4 p-5"
          onSubmit={handlesubmit}
        >
          <div className="py-2">
            <label
              htmlFor="file"
              className="text-white tracking-widest font-bold"
            >
              Upload
            </label>
            {photopreview && (
              <img
                src={[photopreview]}
                alt=""
                className="rounded-full w-[150]px h-[150px] p-5 m-auto"
              />
            )}
            <input
              type="file"
              id="file"
              className="w-full px-3 py-2 text-2xl focus:outline-0 placeholder:text-white text-white border rounded file:bg-slate-500 file:px-3 file:py-2 file:rounded-md file:13px"
              onChange={handlechangefile}
            />
          </div>

          <div className="py-2">
            <button className="bg-purple-600 w-full py-2 rounded text-white  font-bold">
              Upload
            </button>
          </div>
        </form>
      </main>
    </section>
  );
};

export default Uploadphoto;

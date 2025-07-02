import React, { useContext, useState } from "react";
import { _DB } from "../../Backend/Firebase";

import { doc,setDoc } from "firebase/firestore";
import { myGarage } from "../../Context/AuthContext";

const AddProfile = () => {

  let {Authuser}=useContext(myGarage)
  let {uid,email,photoURL,displayName}=Authuser || ""

  let [data, setData] = useState({
    firstname: "",
    lastname: "",
    dob: "",
    age: "",
    gender: "",
    address: "",
    language: "",
    role:"user"
  });

  let {
    firstname,
    lastname,
    dob,
    age,
    gender,
    address,
    language,
    role
  } = data

  let obj = {
    firstname,
    lastname,
    dob,
    age,
    gender,
    address,
    language,
    role
  }
    

  

  function handleChange(event) {
    setData({ ...data, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try{
      console.log("Form Data:",data)
      let user_profile_collection = doc(_DB, "user_profile",uid);
      await setDoc(user_profile_collection, {
      email,photoURL,displayName,uid,role,...obj})
    } 
    catch(err){
      
    }
  }

  return (
    <section className="w-[83vw] h-full bg-slate-800 flex justify-center items-center flex-col p-10 overflow-hidden">
      <header>
        <h1 className="text-4xl font-bold text-purple-700 pt-2 text-center mb-4">
          Update Profile
        </h1>
      </header>
      <div className="w-[900px] bg-slate-600 rounded-lg p-7 overflow-hidden" onClick={handleSubmit}>
        <form className="grid grid-cols-3 gap-4">
          <div>
            <label htmlFor="firstname" className="text-gray-300 mb-1 block text-xl font-extrabold">
              First Name
            </label>
            <input
              type="text"
              id="firstname"
              placeholder="Enter Your First Name"
              className="w-full p-2 rounded-lg border border-gray-500 bg-slate-700 text-white outline-none focus:border-blue-500 text-xl"
              onChange={handleChange}
              value={data.firstname}
              name="firstname"
            />
          </div>

          <div>
            <label htmlFor="lastname" className="text-gray-300 mb-1 block text-xl font-extrabold">
              Last Name
            </label>
            <input
              type="text"
              id="lastname"
              placeholder="Enter Your Last Name"
              className="w-full p-2 rounded-lg border border-gray-500 bg-slate-700 text-white outline-none focus:border-blue-500 text-xl"
              onChange={handleChange}
              value={data.lastname}
              name="lastname"
            />
          </div>

          <div>
            <label htmlFor="dob" className="text-gray-300 mb-1 block text-xl font-extrabold">
              Date Of Birth
            </label>
            <input
              type="date"
              id="dob"
              className="w-full p-2 rounded-lg border border-gray-500 bg-slate-700 text-white outline-none focus:border-blue-500 text-xl"
              onChange={handleChange}
              value={data.dob}
              name="dob"
            />
          </div>

          {/* Row 2 */}
          <div>
            <label htmlFor="age" className="text-gray-300 mb-1 block text-xl font-extrabold">
              Age
            </label>
            <input
              type="number"
              id="age"
              placeholder="Enter Your Age"
              className="w-full p-2 rounded-lg text-xl border border-gray-500 bg-slate-700 text-white outline-none focus:border-blue-500"
              onChange={handleChange}
              value={data.age}
              name="age"
            />
          </div>

          <div>
            <label htmlFor="gender" className="text-gray-300 mb-1 block text-xl font-extrabold">
              Gender
            </label>
            <div className="flex gap-2 text-xl">
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={data.gender === "Male"}
                  onChange={handleChange}
                />
                Male
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={data.gender === "Female"}
                  onChange={handleChange}
                />
                Female
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Others"
                  checked={data.gender === "Others"}
                  onChange={handleChange}
                />
                Others
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="language" className="text-gray-300 mb-1 block text-xl font-extrabold">
              Language
            </label>
            <input
              type="text"
              id="language"
              placeholder="Preferred Language"
              className="w-full p-2 rounded-lg border  border-gray-500 bg-slate-700 text-white outline-none focus:border-blue-500 text-xl"
              onChange={handleChange}
              value={data.language}
              name="language"
            />
          </div>
        </form>

       
        <div className="mt-4">
          <label htmlFor="address" className="text-gray-300 mb-1 block text-xl font-extrabold">
            Address
          </label>
          <textarea
            id="address"
            className="w-full p-2 rounded-lg border border-gray-500 bg-slate-700 text-white outline-none focus:border-blue-500"
            onChange={handleChange}
            value={data.address}
            name="address"
          />
        </div>

        <button className="mt-5 bg-purple-600 hover:bg-purple-500 w-full cursor-pointer rounded-md text-white px-4 py-2 transition duration-300">
          Add Profile
        </button>
      </div>
    </section>
  );
};

export default AddProfile;
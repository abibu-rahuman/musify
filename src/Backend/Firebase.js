import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyBVYFb_Nt8s_lhko0E5vGVkliay5c0QkbM",
  authDomain: "musify-fd6da.firebaseapp.com",
  projectId: "musify-fd6da",
  storageBucket: "musify-fd6da.firebasestorage.app",
  messagingSenderId: "643011181625",
  appId: "1:643011181625:web:e8fcf4488e5c378be421e8",
  measurementId: "G-QK0FYYFMDC"
};


const app = initializeApp(firebaseConfig);
export let _Auth=getAuth(app);
export let _DB=getFirestore(app);   

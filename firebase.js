import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC65RISS4N0zvdzAM6vrv7MtBOEOGfKgnI",
  authDomain: "temperatu-5b915.firebaseapp.com",
  databaseURL: "https://temperatu-5b915-default-rtdb.firebaseio.com",
  projectId: "temperatu-5b915",
  storageBucket: "temperatu-5b915.firebasestorage.app",
  messagingSenderId: "979630282576",
  appId: "1:979630282576:web:a594ad2bf708b38f403e55",
  measurementId: "G-WBTV1D3YNK"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };

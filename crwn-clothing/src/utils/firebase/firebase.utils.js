import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInWithRedirect,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDqvx7eN9W_x9UwOZ-pu2H6ZS2jjlvGvKA",
  authDomain: "crwn-clothing-db-24a34.firebaseapp.com",
  projectId: "crwn-clothing-db-24a34",
  storageBucket: "crwn-clothing-db-24a34.appspot.com",
  messagingSenderId: "860752756341",
  appId: "1:860752756341:web:0c19f3b26c3c61a2b5c23c",
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

export const auth = getAuth();
export const signInWithGooglePopup = () => signInWithPopup(auth, provider);

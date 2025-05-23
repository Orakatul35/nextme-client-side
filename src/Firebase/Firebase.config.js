import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDvWeXQxTVTjwOojQDjShktlrfnZLNsXgo",
  authDomain: "next-me-be1b6.firebaseapp.com",
  projectId: "next-me-be1b6",
  storageBucket: "next-me-be1b6.appspot.com",
  messagingSenderId: "667878651574",
  appId: "1:667878651574:web:859efa3797038b57119817",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;

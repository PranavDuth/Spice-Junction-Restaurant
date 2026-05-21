//page_3/firebase-config.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBcrHIJaRCRVaOMyX7_LRNT_VQkuqYvu6k",
  authDomain: "pranavrestaurant-533a7.firebaseapp.com",
  projectId: "pranavrestaurant-533a7",
  storageBucket: "pranavrestaurant-533a7.firebasestorage.app",
  messagingSenderId: "19028120296",
  appId: "1:19028120296:web:b7cdc402ad448bbac8af5d"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
export { db, auth };
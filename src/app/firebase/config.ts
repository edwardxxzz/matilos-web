// Import the functions you need from the SDKs you need

import {getAuth} from "firebase/auth";
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getDatabase} from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCMrR4egE2PjCjCniV3RCGF4bM2vIPk5ew",
  authDomain: "dse-portaria.firebaseapp.com",
  databaseURL: "https://dse-portaria-default-rtdb.firebaseio.com",
  projectId: "dse-portaria",
  storageBucket: "dse-portaria.firebasestorage.app",
  messagingSenderId: "985080170814",
  appId: "1:985080170814:web:b1d766c5ae5b7f0cff446f",
  measurementId: "G-1VV2Q0VQ0R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);
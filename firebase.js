import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC113y2kDH1LcNHknYY8IogzQ-dlIMD6sc",  // ✅ REAL KEY
  authDomain: "supply-chain-app-17dfd.firebaseapp.com",
  projectId: "supply-chain-app-17dfd",
  storageBucket: "supply-chain-app-17dfd.appspot.com", // ✅ FIXED (important)
  messagingSenderId: "197149092248",
  appId: "1:197149092248:web:7d65735f11ee95b330a3ed"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
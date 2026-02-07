import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDZh_DwZzzhfezMITrUPg0OOv8rc_bei7A",
  authDomain: "engagementmonitor-e65c7.firebaseapp.com",
  projectId: "engagementmonitor-e65c7",
  storageBucket: "engagementmonitor-e65c7.appspot.com",
  messagingSenderId: "856574937306",
  appId: "1:856574937306:web:df37f79909259eccd13de3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };

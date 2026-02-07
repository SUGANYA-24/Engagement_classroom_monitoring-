// js/auth.js

import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

// Elements
const email = document.getElementById("email");
const password = document.getElementById("password");
const role = document.getElementById("role");

// -------------------------------
// LOGIN
// -------------------------------
document.getElementById("loginBtn").addEventListener("click", async () => {
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value);

    if (role.value === "student") {
      window.location.href = "student.html";
    } else if (role.value === "teacher") {
      window.location.href = "teacher.html";
    } else {
      alert("Please select a role");
    }
  } catch (err) {
    alert(err.message);
  }
});

// -------------------------------
// REGISTER (Optional)
// -------------------------------
const registerBtn = document.getElementById("registerBtn");
if (registerBtn) {
  registerBtn.addEventListener("click", async () => {
    try {
      await createUserWithEmailAndPassword(auth, email.value, password.value);
      alert("✅ Account created. Please login.");
    } catch (err) {
      alert(err.message);
    }
  });
}

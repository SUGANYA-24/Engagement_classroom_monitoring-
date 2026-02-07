// js/student.js

import { auth, db } from "./firebase.js";
import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const video = document.getElementById("video");
const engagementText = document.getElementById("engagementStatus");

let engagementState = "neutral";

// -------------------------------
// CAMERA ACCESS (CONSENT BASED)
// -------------------------------
async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;
  } catch (err) {
    alert("Camera permission is required for engagement detection.");
  }
}

// -------------------------------
// SIMPLE ENGAGEMENT LOGIC
// -------------------------------
setInterval(() => {
  if (!video.srcObject) return;

  engagementState = video.readyState === 4 ? "engaged" : "disengaged";
  engagementText.innerText = engagementState.toUpperCase();

  sendEngagement();
}, 5000);

// -------------------------------
// SEND ENGAGEMENT TO FIREBASE
// -------------------------------
async function sendEngagement() {
  try {
    await addDoc(collection(db, "engagement"), {
      status: engagementState,
      time: serverTimestamp()
    });
  } catch (err) {
    console.error("Error sending engagement:", err);
  }
}

// -------------------------------
// MANUAL FEEDBACK BUTTONS
// -------------------------------
window.sendFeedback = async function (status) {
  try {
    await addDoc(collection(db, "feedback"), {
      status: status, // 'understand', 'confused', 'not_understand'
      topic: null,    // feedback buttons do not need topic
      time: serverTimestamp()
    });

    alert("✅ Feedback sent anonymously");
  } catch (err) {
    alert("❌ Error sending feedback: " + err.message);
  }
};

// -------------------------------
// SEND CONFUSION TEXT
// -------------------------------
window.sendConfusionText = async function () {
  const topic = document.getElementById("confusionText").value.trim();

  if (!topic) {
    alert("❌ Please enter a topic if confused");
    return;
  }

  try {
    await addDoc(collection(db, "feedback"), {
      status: "confused",
      topic: topic,
      time: serverTimestamp()
    });

    alert("✅ Confusion text sent");
    document.getElementById("confusionText").value = "";
  } catch (err) {
    alert("❌ Error: " + err.message);
  }
};

// -------------------------------
// SEND SUGGESTION
// -------------------------------
window.sendSuggestion = async function () {
  const suggestionText = document.getElementById("suggestionText").value.trim();

  if (!suggestionText) {
    alert("❌ Please type your suggestion");
    return;
  }

  try {
    await addDoc(collection(db, "suggestions"), {
      studentEmail: auth.currentUser.email,
      suggestion: suggestionText,
      time: serverTimestamp()
    });

    alert("✅ Suggestion sent");
    document.getElementById("suggestionText").value = "";
  } catch (err) {
    alert("❌ Error sending suggestion: " + err.message);
  }
};

// -------------------------------
// JOIN CLASS
// -------------------------------
window.joinClass = async function () {
  const classCode = document.getElementById("classCode").value.trim();

  if (!classCode) {
    alert("❌ Please enter a class code");
    return;
  }

  try {
    await addDoc(collection(db, "joinedClasses"), {
      studentEmail: auth.currentUser.email,
      classCode: classCode,
      time: serverTimestamp()
    });

    alert("✅ Successfully joined class: " + classCode);

    document.getElementById("classCode").disabled = true;
    document.querySelector('button[onclick="joinClass()"]').disabled = true;

  } catch (err) {
    alert("❌ Error joining class: " + err.message);
  }
};

// -------------------------------
// Export functions to HTML buttons
// -------------------------------
window.startCamera = startCamera;

window.joinClass = async function () {
  const classCode = document.getElementById("classCode").value.trim();

  if (!classCode) {
    alert("❌ Please enter a class code");
    return;
  }

  try {
    // Save the student join info
    await addDoc(collection(db, "joinedClasses"), {
      studentEmail: auth.currentUser.email,
      classCode: classCode,
      time: serverTimestamp()
    });

    alert("✅ Successfully joined class: " + classCode);

    // Disable input & button
    document.getElementById("classCode").disabled = true;
    document.querySelector('button[onclick="joinClass()"]').disabled = true;

    // Redirect to the actual class page
    window.location.href = `studentClass.html?code=${classCode}`; 
    // optional: pass class code as query param
  } catch (err) {
    alert("❌ Error joining class: " + err.message);
  }
};


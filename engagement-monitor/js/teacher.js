// js/teacher.js


import { db } from "./firebase.js";
import {
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

// -------------------------------
// ENGAGEMENT ANALYTICS
// -------------------------------
onSnapshot(collection(db, "engagement"), (snapshot) => {
  let engaged = 0;
  let neutral = 0;
  let disengaged = 0;

  snapshot.forEach(doc => {
    const s = doc.data().status;
    if (s === "engaged") engaged++;
    else if (s === "neutral") neutral++;
    else disengaged++;
  });

  const total = engaged + neutral + disengaged || 1;

  document.getElementById("engagedPercent").innerText =
    Math.round((engaged / total) * 100) + "%";

  document.getElementById("neutralPercent").innerText =
    Math.round((neutral / total) * 100) + "%";

  document.getElementById("disengagedPercent").innerText =
    Math.round((disengaged / total) * 100) + "%";

  // Alert badge
  const alertBadge = document.getElementById("alertBadge");
  if ((engaged / total) * 100 < 50) {
    alertBadge.innerText = "Low Engagement!";
    alertBadge.classList.add("alert");
  } else {
    alertBadge.innerText = "Class Stable";
    alertBadge.classList.remove("alert");
  }
});

// -------------------------------
// FEEDBACK ANALYTICS
// -------------------------------
onSnapshot(collection(db, "feedback"), (snapshot) => {
  let topicMap = {};
  let list = document.getElementById("confusionList");
  list.innerHTML = "";

  snapshot.forEach(doc => {
    const d = doc.data();

    if (d.status !== "understand" && d.topic !== "N/A") {
      topicMap[d.topic] = (topicMap[d.topic] || 0) + 1;
    }
  });

  for (let topic in topicMap) {
    const li = document.createElement("li");
    li.innerText = `${topic} → ${topicMap[topic]} students confused`;
    list.appendChild(li);
  }

  if (Object.keys(topicMap).length === 0) {
    list.innerHTML = "<li>No confusion reported ✅</li>";
  }
});
// -------------------------------
// GENERATE CLASS CODE
// -------------------------------
window.generateClassCode = function() {
  // Generate a simple 6-digit alphanumeric code
  const code = Math.random().toString(36).substring(2, 8).toUpperCase();

  // Update HTML
  document.getElementById("classCode").innerText = code;

  alert("✅ New class code generated: " + code);

  // Optional: Save to Firebase if you want
  // addDoc(collection(db, "classes"), { code: code, time: serverTimestamp() });
};
const teacherVideo = document.getElementById("teacherVideo");

async function startTeacherCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    teacherVideo.srcObject = stream;
  } catch (err) {
    alert("Camera permission is required for live engagement analysis.");
  }
}


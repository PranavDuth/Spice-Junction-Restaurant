//page_3/admin.js

import { auth, db } from "./firebase-config.js";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  collection,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
onAuthStateChanged(auth, function(user) {
  if (user) {
    showDashboard();
    loadApplications();
  }
});
document.getElementById("login-btn").addEventListener("click", async function() {
  const email = document.getElementById("admin-email").value.trim();
  const password = document.getElementById("admin-password").value;
  const errEl = document.getElementById("login-error");
  errEl.textContent = "";
  try {
    await signInWithEmailAndPassword(auth, email, password);
    showDashboard();
    loadApplications();
  } catch (e) {
    errEl.textContent = "Invalid email or password. Please try again.";
  }
});
document.getElementById("logout-btn").addEventListener("click", async function() {
  await signOut(auth);
  window.location.href = "../page_1_Menu/index.html";
});
function showDashboard() {
  document.getElementById("login-section").style.display = "none";
  document.getElementById("dashboard-section").style.display = "block";
}
async function loadApplications() {
  const loadingEl = document.getElementById("loading-msg");
  const noDataEl = document.getElementById("no-data-msg");
  const tableEl = document.getElementById("app-table");
  const tbody = document.getElementById("app-body");
  loadingEl.style.display = "block";
  noDataEl.style.display = "none";
  tableEl.style.display = "none";
  try {
    const q = query(collection(db, "applications"), orderBy("submittedAt", "desc"));
    const snapshot = await getDocs(q);
    loadingEl.style.display = "none";
    if (snapshot.empty) {
      noDataEl.style.display = "block";
      return;
    }
    tbody.innerHTML = "";
    snapshot.docs.forEach(function(doc, index) {
      const d = doc.data();
      const submittedAt = d.submittedAt
        ? new Date(d.submittedAt.seconds * 1000).toLocaleString()
        : "N/A";
      const row = document.createElement("tr");
      row.innerHTML =
        "<td>" + (index + 1) + "</td>" +
        "<td>" + d.fullName + "</td>" +
        "<td>" + d.email + "</td>" +
        "<td>" + d.phone + "</td>" +
        "<td>" + d.position + "</td>" +
        "<td>" + d.experience + " yrs</td>" +
        "<td>" + d.reason + "</td>" +
        "<td>" + submittedAt + "</td>";
      tbody.appendChild(row);
    });
    tableEl.style.display = "table";
  } catch (err) {
    loadingEl.textContent = "Failed to load applications.";
  }
}

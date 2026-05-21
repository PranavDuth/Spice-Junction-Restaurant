//page_3/Careers.js

import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
function clearErrors() {
  document.getElementById("err-name").textContent = "";
  document.getElementById("err-email").textContent = "";
  document.getElementById("err-phone").textContent = "";
  document.getElementById("err-position").textContent = "";
  document.getElementById("err-exp").textContent = "";
  document.getElementById("err-reason").textContent = "";
}
function validate() {
  clearErrors();
  let valid = true;
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const position = document.getElementById("position").value;
  const exp = document.getElementById("experience").value;
  const reason = document.getElementById("reason").value.trim();
  if (!name) {
    document.getElementById("err-name").textContent = "Name is required";
    valid = false;
  }
  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    document.getElementById("err-email").textContent = "Please enter a valid email";
    valid = false;
  }
  if (!phone || !/^\d{10}$/.test(phone)) {
    document.getElementById("err-phone").textContent = "Enter a valid 10-digit phone number";
    valid = false;
  }
  if (!position) {
    document.getElementById("err-position").textContent = "Please select a position";
    valid = false;
  }
  if (exp === "" || Number(exp) < 0) {
    document.getElementById("err-exp").textContent = "Enter valid years of experience";
    valid = false;
  }
  if (reason.length < 20) {
    document.getElementById("err-reason").textContent = "Minimum 20 characters required";
    valid = false;
  }
  return valid;
}
document.getElementById("career-form").addEventListener("submit", async function(e) {
  e.preventDefault();
  if (!validate()) return;
  const btn = document.getElementById("submit-btn");
  const successEl = document.getElementById("success-msg");
  const errorEl = document.getElementById("form-error-msg");
  btn.disabled = true;
  successEl.style.display = "none";
  errorEl.style.display = "none";
  const data = {
    fullName: document.getElementById("fullName").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    position: document.getElementById("position").value,
    experience: document.getElementById("experience").value,
    reason: document.getElementById("reason").value.trim(),
    submittedAt: serverTimestamp()
  };
  try {
    await addDoc(collection(db, "applications"), data);
    document.getElementById("career-form").reset();
    successEl.textContent = "Application submitted successfully! We will get back to you soon.";
    successEl.style.display = "block";
  } catch (err) {
    errorEl.textContent = "Submission failed. Please try again later.";
    errorEl.style.display = "block";
  }
  btn.disabled = false;
});


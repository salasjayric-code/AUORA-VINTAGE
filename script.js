
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

/* =====================================
   FIREBASE CONFIGURATION
   Replace with ARNISADOR Firebase config
===================================== */

const firebaseConfig = {
  apiKey: "YOUR_ARNISADOR_API_KEY",
  authDomain: "YOUR_ARNISADOR_PROJECT.firebaseapp.com",
  projectId: "YOUR_ARNISADOR_PROJECT",
  storageBucket: "YOUR_ARNISADOR_PROJECT.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

/* INITIALIZE FIREBASE */

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

/* =====================================
   SIGN UP AND LOGIN
===================================== */

const form = document.getElementById("authForm");

if (form) {
  let isSignup = true;

  const title = document.getElementById("formTitle");
  const description = document.getElementById("description");
  const button = document.getElementById("submitBtn");
  const switchText = document.getElementById("switchText");
  const switchLink = document.getElementById("switchLink");
  const message = document.getElementById("message");
  const password = document.getElementById("password");

  /* SWITCH BETWEEN SIGN UP AND LOGIN */

  switchLink.addEventListener("click", (event) => {
    event.preventDefault();

    isSignup = !isSignup;

    title.innerHTML = isSignup
      ? "Create your <em>account.</em>"
      : "Welcome <em>back.</em>";

    description.textContent = isSignup
      ? "Become part of a community that honors the art, discipline, and heritage of Filipino Martial Arts."
      : "Sign in and continue your ARNISADOR journey.";

    button.textContent = isSignup
      ? "CREATE ACCOUNT →"
      : "SIGN IN →";

    switchText.textContent = isSignup
      ? "Already have an account?"
      : "Don't have an account?";

    switchLink.textContent = isSignup
      ? "LOG IN"
      : "SIGN UP";

    password.autocomplete = isSignup
      ? "new-password"
      : "current-password";

    message.textContent = "";
  });

  /* EMAIL AUTHENTICATION */

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const pass = password.value;

    button.disabled = true;
    button.textContent = "PLEASE WAIT...";
    message.textContent = "";

    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(
          auth,
          email,
          pass
        );

        message.textContent =
          "Account created successfully! Welcome to ARNISADOR.";

      } else {
        await signInWithEmailAndPassword(
          auth,
          email,
          pass
        );

        message.textContent =
          "Login successful! Welcome back.";
      }

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1200);

    } catch (error) {

      const errors = {
        "auth/email-already-in-use":
          "This email is already registered. Please log in.",

        "auth/invalid-email":
          "Please enter a valid email address.",

        "auth/weak-password":
          "Password must be at least 6 characters.",

        "auth/invalid-credential":
          "Incorrect email or password.",

        "auth/too-many-requests":
          "Too many attempts. Please try again later.",

        "auth/operation-not-allowed":
          "Enable Email/Password in Firebase Authentication.",

        "auth/unauthorized-domain":
          "This domain is not authorized in Firebase."
      };

      message.textContent =
        errors[error.code] || "Something went wrong. Please try again.";

      button.disabled = false;
      button.textContent = isSignup
        ? "CREATE ACCOUNT →"
        : "SIGN IN →";
    }
  });
}

/* =====================================
   GOOGLE SIGN UP / LOGIN
===================================== */

const googleBtn = document.getElementById("googleBtn");

if (googleBtn) {

  googleBtn.addEventListener("click", async () => {

    const message = document.getElementById("message");

    googleBtn.disabled = true;
    googleBtn.textContent = "CONNECTING TO GOOGLE...";
    message.textContent = "";

    try {

      const result = await signInWithPopup(
        auth,
        googleProvider
      );

      message.textContent =
        `Welcome to ARNISADOR, ${result.user.displayName || "Member"}!`;

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1200);

    } catch (error) {

      const errors = {
        "auth/popup-closed-by-user":
          "Google sign-in was cancelled.",

        "auth/popup-blocked":
          "Your browser blocked the Google sign-in window.",

        "auth/unauthorized-domain":
          "Authorize this website domain in Firebase.",

        "auth/account-exists-with-different-credential":
          "An account already exists with this email using another sign-in method.",

        "auth/operation-not-allowed":
          "Enable Google in Firebase Authentication."
      };

      message.textContent =
        errors[error.code] || "Google sign-in failed. Please try again.";

      googleBtn.disabled = false;
      googleBtn.textContent = "CONTINUE WITH GOOGLE";
    }
  });
}

/* =====================================
   HOMEPAGE ACCOUNT STATUS
===================================== */

const accountStatus = document.getElementById("accountStatus");
const logoutBtn = document.getElementById("logoutBtn");

onAuthStateChanged(auth, (user) => {

  if (accountStatus) {
    accountStatus.textContent = user
      ? "Logged in as: " + user.email
      : "You are browsing as a guest.";
  }

  if (logoutBtn) {
    logoutBtn.hidden = !user;
  }

});

/* =====================================
   LOG OUT
===================================== */

if (logoutBtn) {

  logoutBtn.addEventListener("click", async () => {

    try {

      await signOut(auth);
      alert("You have logged out successfully.");

    } catch (error) {

      alert("Unable to log out. Please try again.");

    }

  });

}

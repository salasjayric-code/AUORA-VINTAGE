
import { initializeApp } from
  "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from
  "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBgw20S1v9fdNigBCTmNKZxGEyElcuRv30",
  authDomain: "aurora-vintage.firebaseapp.com",
  projectId: "aurora-vintage",
  storageBucket: "aurora-vintage.firebasestorage.app",
  messagingSenderId: "269744216598",
  appId: "1:269744216598:web:142f2cf6907107a3c87337",
  measurementId: "G-GWSFPDDLFK"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// SIGN UP AND LOGIN
const form = document.getElementById("authForm");

if (form) {
  let isSignup = true;

  const title = document.getElementById("formTitle");
  const description = document.getElementById("description");
  const button = document.getElementById("submitBtn");
  const switchText = document.getElementById("switchText");
  const switchLink = document.getElementById("switchLink");
  const message = document.getElementById("message");

  switchLink.addEventListener("click", (event) => {
    event.preventDefault();
    isSignup = !isSignup;

    title.textContent = isSignup
      ? "Create Your Account" : "Welcome Back";

    description.textContent = isSignup
      ? "Join us and discover timeless elegance."
      : "Log in to your Aurora Vintage account.";

    button.textContent = isSignup
      ? "CREATE ACCOUNT" : "LOG IN";

    switchText.textContent = isSignup
      ? "Already have an account?" : "Don't have an account?";

    switchLink.textContent = isSignup ? "Log In" : "Sign Up";
    document.getElementById("password").autocomplete =
      isSignup ? "new-password" : "current-password";

    message.textContent = "";
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    button.disabled = true;
    message.textContent = "Please wait...";

    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password);
        message.textContent = "Account created! Welcome to Aurora Vintage.";
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        message.textContent = "Login successful! Welcome back.";
      }

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1200);

    } catch (error) {
      const errors = {
        "auth/email-already-in-use": "Email is already registered. Please log in.",
        "auth/invalid-email": "Please enter a valid email.",
        "auth/weak-password": "Password must be at least 6 characters.",
        "auth/invalid-credential": "Incorrect email or password.",
        "auth/too-many-requests": "Too many attempts. Try again later.",
        "auth/operation-not-allowed": "Enable Email/Password in Firebase."
      };

      message.textContent =
        errors[error.code] || "Error: " + error.message;

      button.disabled = false;
    }
  });
}

// SHOW ACCOUNT STATUS ON HOMEPAGE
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

// LOG OUT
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

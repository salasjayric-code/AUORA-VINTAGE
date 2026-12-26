
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

// ========================================
// FIREBASE CONFIGURATION
// ========================================

const firebaseConfig = {
  apiKey: "AIzaSyBgw20S1v9fdNigBCTmNKZxGEyElcuRv30",
  authDomain: "aurora-vintage.firebaseapp.com",
  projectId: "aurora-vintage",
  storageBucket: "aurora-vintage.firebasestorage.app",
  messagingSenderId: "269744216598",
  appId: "1:269744216598:web:142f2cf6907107a3c87337",
  measurementId: "G-GWSFPDDLFK"
};

// ========================================
// INITIALIZE FIREBASE
// ========================================

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: "select_account"
});

// ========================================
// LANDING PAGE REDIRECT
// ========================================

const LANDING_PAGE = "index.html";

function redirectToLanding() {
  window.location.replace(LANDING_PAGE);
}

// ========================================
// HTML ELEMENTS
// ========================================

const authForm = document.getElementById("authForm");
const formTitle = document.getElementById("formTitle");
const description = document.getElementById("description");
const submitBtn = document.getElementById("submitBtn");
const switchText = document.getElementById("switchText");
const switchLink = document.getElementById("switchLink");
const message = document.getElementById("message");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const googleBtn = document.getElementById("googleBtn");

const accountStatus = document.getElementById("accountStatus");
const logoutBtn = document.getElementById("logoutBtn");

let isLogin = false;
let isProcessing = false;

// ========================================
// DISPLAY MESSAGES
// ========================================

function showMessage(text, type = "error") {
  if (!message) return;

  message.textContent = text;
  message.style.color =
    type === "success" ? "#b99a65" : "#df806d";
}

// ========================================
// FIREBASE ERROR HANDLING
// ========================================

function getFriendlyError(error) {
  const errors = {
    "auth/unauthorized-domain":
      "This domain is not authorized in Firebase.",

    "auth/operation-not-allowed":
      "Google sign-in is not enabled in Firebase.",

    "auth/popup-blocked":
      "Your browser blocked the Google sign-in popup.",

    "auth/popup-closed-by-user":
      "Google sign-in was cancelled.",

    "auth/invalid-credential":
      "Invalid Google credentials. Check your Firebase settings.",

    "auth/email-already-in-use":
      "This email already has an account. Please sign in.",

    "auth/invalid-email":
      "Please enter a valid email address.",

    "auth/weak-password":
      "Password must contain at least 6 characters.",

    "auth/user-not-found":
      "No account found. Please create an account first.",

    "auth/wrong-password":
      "Incorrect password. Please try again.",

    "auth/network-request-failed":
      "Network error. Check your internet connection."
  };

  return errors[error.code] ||
    `Authentication failed: ${error.code || error.message}`;
}

// ========================================
// SIGNUP / LOGIN SWITCH
// ========================================

function updateMode() {
  if (formTitle) {
    formTitle.innerHTML = isLogin
      ? "WELCOME <em>BACK</em>"
      : "JOIN THE <em>LEGACY</em>";
  }

  if (description) {
    description.textContent = isLogin
      ? "Sign in to continue your journey."
      : "Create your account and become part of the Arnisador community.";
  }

  if (switchText) {
    switchText.textContent = isLogin
      ? "Don't have an account?"
      : "Already have an account?";
  }

  if (switchLink) {
    switchLink.textContent = isLogin
      ? "Create Account"
      : "Sign In";
  }

  if (submitBtn) {
    submitBtn.textContent = isLogin
      ? "SIGN IN"
      : "CREATE ACCOUNT";
  }

  showMessage("");
}

if (switchLink) {
  switchLink.addEventListener("click", (event) => {
    event.preventDefault();

    isLogin = !isLogin;
    updateMode();
  });
}

// ========================================
// EMAIL SIGNUP / SIGNIN
// ========================================

if (authForm) {
  authForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isProcessing) return;

    const email = emailInput?.value.trim();
    const password = passwordInput?.value;

    if (!email || !password) {
      showMessage("Please complete all required fields.");
      return;
    }

    isProcessing = true;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "PLEASE WAIT...";
    }

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );
      } else {
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
      }

      showMessage("Welcome to ARNISADOR!", "success");

      redirectToLanding();

    } catch (error) {
      console.error("EMAIL AUTH ERROR:", error);
      showMessage(getFriendlyError(error));

    } finally {
      isProcessing = false;

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = isLogin
          ? "SIGN IN"
          : "CREATE ACCOUNT";
      }
    }
  });
}

// ========================================
// GOOGLE SIGNUP / SIGNIN
// ========================================

if (googleBtn) {
  googleBtn.addEventListener("click", async () => {
    if (isProcessing) return;

    isProcessing = true;
    googleBtn.disabled = true;
    googleBtn.textContent = "CONNECTING TO GOOGLE...";

    try {
      const result = await signInWithPopup(
        auth,
        googleProvider
      );

      console.log(
        "GOOGLE SIGN-IN SUCCESS:",
        result.user.email
      );

      showMessage("Welcome to ARNISADOR!", "success");

      redirectToLanding();

    } catch (error) {
      console.error("GOOGLE SIGN-IN ERROR:", {
        code: error.code,
        message: error.message
      });

      showMessage(getFriendlyError(error));

    } finally {
      isProcessing = false;
      googleBtn.disabled = false;
      googleBtn.textContent = "CONTINUE WITH GOOGLE";
    }
  });
}

// ========================================
// AUTHENTICATION STATE
// ========================================

onAuthStateChanged(auth, (user) => {
  if (accountStatus) {
    accountStatus.textContent = user
      ? `SIGNED IN AS ${user.email}`
      : "NOT SIGNED IN";
  }

  if (logoutBtn) {
    logoutBtn.hidden = !user;
  }
});

// ========================================
// LOGOUT
// ========================================

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);
      window.location.href = "signup.html";

    } catch (error) {
      console.error("LOGOUT ERROR:", error);
      alert("Unable to sign out. Please try again.");
    }
  });
}

// ========================================
// INITIALIZE
// ========================================

updateMode();

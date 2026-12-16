
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    updateProfile,
    GoogleAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// FIREBASE CONFIG
const firebaseConfig = {
    apiKey: "AIzaSyBgw20S1v9fdNigBCTmNKZxGEyElcuRv30",
    authDomain: "atelier-vintage.firebaseapp.com",
    projectId: "atelier-vintage",
    storageBucket: "atelier-vintage.firebasestorage.app",
    messagingSenderId: "514378719746",
    appId: "1:269744216598:web:5ebff8633b7511bcc87337"
};

// INITIALIZE
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const form = document.getElementById("signupForm");
const message = document.getElementById("message");
const signupButton = document.getElementById("signupButton");

// EMAIL SIGN UP
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    try {
        signupButton.disabled = true;
        signupButton.textContent = "CREATING ACCOUNT...";

        const result = await createUserWithEmailAndPassword(
            auth, email, password
        );

        await updateProfile(result.user, {
            displayName: name
        });

        window.location.href = "collection.html";

    } catch (error) {
        message.textContent = error.message;
        signupButton.disabled = false;
        signupButton.textContent = "CREATE ACCOUNT";
    }
});

// GOOGLE SIGN IN
document.getElementById("googleButton").addEventListener("click", async () => {
    try {
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
        window.location.href = "collection.html";
    } catch (error) {
        message.textContent = error.message;
    }
});
  

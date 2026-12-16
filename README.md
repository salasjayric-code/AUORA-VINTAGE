
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AURORA VINTAGE | Create Account</title>

<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'DM Sans', sans-serif;
    background: #F6F1E9;
    color: #30271F;
    min-height: 100vh;
}

nav {
    padding: 25px 7%;
    border-bottom: 1px solid #e4dacb;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 29px;
    letter-spacing: 4px;
    font-weight: 600;
}

nav a {
    color: #887966;
    text-decoration: none;
    font-size: 13px;
}

.container {
    min-height: calc(100vh - 85px);
    display: grid;
    grid-template-columns: 1fr 1fr;
}

.image-section {
    background:
    linear-gradient(rgba(30,20,10,.15), rgba(30,20,10,.35)),
    url('https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=85')
    center/cover;
    display: flex;
    align-items: flex-end;
    padding: 55px;
    color: white;
}

.image-section h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 48px;
    font-weight: 400;
}

.image-section p {
    margin-top: 10px;
    letter-spacing: 2px;
    font-size: 11px;
}

.form-section {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 55px 30px;
}

.form-box {
    width: 100%;
    max-width: 390px;
}

.form-box h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 43px;
    font-weight: 500;
    margin-bottom: 8px;
}

.subtitle {
    color: #887966;
    font-size: 13px;
    margin-bottom: 30px;
}

label {
    display: block;
    font-size: 12px;
    margin-bottom: 8px;
}

input {
    width: 100%;
    padding: 14px;
    margin-bottom: 19px;
    border: 1px solid #d8cbbb;
    background: #FBF9F5;
    outline: none;
    font-family: inherit;
    font-size: 13px;
}

input:focus {
    border-color: #A18A6B;
}

button {
    width: 100%;
    padding: 15px;
    border: none;
    background: #30271F;
    color: white;
    font-family: inherit;
    letter-spacing: 2px;
    font-size: 11px;
    cursor: pointer;
    transition: .3s;
}

button:hover {
    background: #A18A6B;
}

.google-btn {
    margin-top: 12px;
    background: transparent;
    border: 1px solid #d8cbbb;
    color: #30271F;
}

.google-btn:hover {
    background: #E9E0D3;
    color: #30271F;
}

.login-text {
    text-align: center;
    font-size: 12px;
    color: #887966;
    margin-top: 25px;
}

.login-text a {
    color: #30271F;
    font-weight: 600;
    text-decoration: none;
}

#message {
    font-size: 12px;
    margin-top: 15px;
    text-align: center;
    color: #9b3939;
}

@media(max-width: 750px) {
    .container {
        grid-template-columns: 1fr;
    }

    .image-section {
        min-height: 260px;
        padding: 30px;
    }

    .image-section h2 {
        font-size: 36px;
    }

    .form-section {
        padding: 45px 25px;
    }
}
</style>
</head>

<body>

<nav>
    <div class="logo">AURORA VINTAGE</div>
    <a href="login.html">Already a member? Sign In</a>
</nav>

<main class="container">

    <section class="image-section">
        <div>
            <h2>Rings with a Story.</h2>
            <p>TIMELESS ELEGANCE · VINTAGE BEAUTY</p>
        </div>
    </section>

    <section class="form-section">
        <div class="form-box">

            <h1>Create Account</h1>
            <p class="subtitle">
                Join Aurora Vintage and discover timeless elegance.
            </p>

            <form id="signupForm">

                <label for="name">Full Name</label>
                <input type="text" id="name" placeholder="Enter your full name" required>

                <label for="email">Email Address</label>
                <input type="email" id="email" placeholder="Enter your email" required>

                <label for="password">Password</label>
                <input type="password" id="password" placeholder="Create a password" minlength="6" required>

                <label for="confirmPassword">Confirm Password</label>
                <input type="password" id="confirmPassword" placeholder="Confirm your password" required>

                <button type="submit" id="signupButton">
                    CREATE ACCOUNT
                </button>

            </form>

            <button class="google-btn" id="googleButton" type="button">
                CONTINUE WITH GOOGLE
            </button>

            <p id="message" role="status"></p>

            <p class="login-text">
                Already have an account?
                <a href="login.html">Sign In</a>
            </p>

        </div>
    </section>

</main>

<script type="module">
import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    updateProfile,
    GoogleAuthProvider,
    signInWithPopup
} from
"https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// Replace these placeholders with your Firebase Web App settings.
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "atelier-vintage.firebaseapp.com",
    projectId: "atelier-vintage",
    storageBucket: "atelier-vintage.firebasestorage.app",
    messagingSenderId: "514378719746",
    appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const form = document.getElementById("signupForm");
const message = document.getElementById("message");
const signupButton = document.getElementById("signupButton");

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
        message.textContent = "";

        const userCredential = await createUserWithEmailAndPassword(
            auth, email, password
        );

        await updateProfile(userCredential.user, {
            displayName: name
        });

        window.location.href = "collection.html";

    } catch (error) {
        message.textContent = error.message;
        signupButton.disabled = false;
        signupButton.textContent = "CREATE ACCOUNT";
    }
});

document.getElementById("googleButton").addEventListener("click", async () => {
    try {
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
        window.location.href = "collection.html";
    } catch (error) {
        message.textContent = error.message;
    }
});
</script>

</body>
</html>

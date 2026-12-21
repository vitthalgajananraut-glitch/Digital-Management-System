import { auth, db } from "./firebase.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import {
    GoogleAuthProvider,
    signInWithPopup,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const authScreen = document.getElementById("auth-screen");
const publicHome = document.getElementById("public-home");
const appShell = document.querySelector(".app-shell");
const isInstalledApp = document.documentElement.dataset.installedApp === "true";
const backToHomeButton = document.getElementById("back-to-home");
const emailForm = document.getElementById("email-form");
const emailInput = document.getElementById("login-email");
const passwordInput = document.getElementById("login-password");
const authMessage = document.getElementById("auth-message");
const authSubtitle = document.getElementById("auth-subtitle");
const submitButton = document.getElementById("email-submit-btn");
const toggleButton = document.getElementById("toggle-mode-btn");
const forgotButton = document.getElementById("forgot-btn");
const googleButton = document.getElementById("google-login-btn");

let isSignUp = false;
const loader = document.getElementById("app-loader");
const hideLoader = () => loader && loader.remove();
setTimeout(hideLoader, 8000);

appShell.hidden = true;
authScreen.hidden = true;
publicHome.hidden = isInstalledApp;
if (isInstalledApp) backToHomeButton.hidden = true;

document.querySelectorAll("[data-show-auth]").forEach(button => {
    button.addEventListener("click", () => {
        publicHome.hidden = true;
        authScreen.hidden = false;
        document.getElementById("login-email").focus();
    });
});
backToHomeButton.addEventListener("click", () => {
    authScreen.hidden = true;
    publicHome.hidden = false;
});

onAuthStateChanged(auth, async (user) => {
    if (user) {
        const ref = doc(db, "users", user.uid, "data", "state");
        try {
            const snap = await getDoc(ref);
            window.kiranaCloud = {
                save: (state) => setDoc(ref, JSON.parse(JSON.stringify(state)))
            };
            window.kiranaStart(snap.exists() ? snap.data() : null);
            authScreen.hidden = true;
            publicHome.hidden = true;
            appShell.hidden = false;
            hideLoader();
        } catch (error) {
            hideLoader();
            console.error("Could not load data:", error);
            authMessage.textContent = "Could not load your data. Check internet and refresh.";
            await signOut(auth);
        }
    } else {
        window.kiranaCloud = null;
        window.kiranaStart(null);
        try { localStorage.removeItem("kirana-store-v1"); } catch (e) {}
        appShell.hidden = true;
        authScreen.hidden = !isInstalledApp;
        publicHome.hidden = isInstalledApp;
        if (isInstalledApp) backToHomeButton.hidden = true;
        hideLoader();
    }
});

window.kiranaLogout = () => signOut(auth);

function friendlyError(error) {
    switch (error.code) {
        case "auth/invalid-email": return "Enter a valid email address.";
        case "auth/missing-password": return "Enter your password.";
        case "auth/weak-password": return "Password must be at least 6 characters.";
        case "auth/email-already-in-use": return "This email already has an account. Try signing in.";
        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found": return "Incorrect email or password.";
        case "auth/too-many-requests": return "Too many attempts. Please try again later.";
        case "auth/network-request-failed": return "Network problem. Check your internet and try again.";
        case "auth/unauthorized-domain": return "This website address is not authorized in Firebase.";
        case "auth/operation-not-allowed": return "This sign-in method is not turned on in Firebase yet.";
        case "auth/popup-blocked": return "Your browser blocked the sign-in window. Allow pop-ups for this site and try again.";
        case "auth/popup-closed-by-user":
        case "auth/cancelled-popup-request": return "Sign-in was cancelled. Please try again.";
        default: return "Something went wrong. Please try again.";
    }
}

function setMode(signUp) {
    isSignUp = signUp;
    submitButton.textContent = signUp ? "Create account" : "Sign in";
    toggleButton.textContent = signUp ? "Already have an account? Sign in" : "New here? Create account";
    authSubtitle.textContent = signUp ? "Create your account to get started." : "Sign in to manage your store.";
    passwordInput.autocomplete = signUp ? "new-password" : "current-password";
    forgotButton.hidden = signUp;
    authMessage.textContent = "";
}

emailForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email) { authMessage.textContent = "Enter your email address."; return; }
    if (!password) { authMessage.textContent = "Enter your password."; return; }
    if (isSignUp && password.length < 6) { authMessage.textContent = "Password must be at least 6 characters."; return; }

    submitButton.disabled = true;
    const label = submitButton.textContent;
    submitButton.textContent = isSignUp ? "Creating..." : "Signing in...";
    authMessage.textContent = "";

    try {
        if (isSignUp) await createUserWithEmailAndPassword(auth, email, password);
        else await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.error("Email auth error:", error);
        authMessage.textContent = friendlyError(error);
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = label;
    }
});

toggleButton.addEventListener("click", () => setMode(!isSignUp));

forgotButton.addEventListener("click", async () => {
    const email = emailInput.value.trim();
    if (!email) { authMessage.textContent = "Type your email above first, then click Forgot password."; return; }
    try {
        await sendPasswordResetEmail(auth, email);
        authMessage.textContent = "If an account exists for this email, a reset link has been sent. Check your inbox and spam.";
    } catch (error) {
        console.error("Reset error:", error);
        authMessage.textContent = friendlyError(error);
    }
});

googleButton.addEventListener("click", async () => {
    googleButton.disabled = true;
    const label = googleButton.textContent;
    googleButton.textContent = "Signing in...";
    authMessage.textContent = "";
    try {
        await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (error) {
        console.error("Google sign-in error:", error);
        authMessage.textContent = friendlyError(error);
    } finally {
        googleButton.disabled = false;
        googleButton.textContent = label;
    }
});

import { auth, db } from "./firebase.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import {
    RecaptchaVerifier,
    signInWithPhoneNumber,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const authScreen = document.getElementById("auth-screen");
const appShell = document.querySelector(".app-shell");
const phoneForm = document.getElementById("phone-form");
const otpForm = document.getElementById("otp-form");
const phoneInput = document.getElementById("login-phone");
const otpInput = document.getElementById("login-otp");
const authMessage = document.getElementById("auth-message");
const sendOtpButton = document.getElementById("send-otp-btn");
const verifyOtpButton = document.getElementById("verify-otp-btn");

let confirmationResult = null;
let recaptchaVerifier = null;

appShell.hidden = true;
authScreen.hidden = false;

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
            appShell.hidden = false;
        } catch (error) {
            console.error("Could not load data:", error);
            authMessage.textContent = "Could not load your data. Check internet and refresh.";
            await signOut(auth);
        }
    } else {
        window.kiranaCloud = null;
        window.kiranaStart(null);
        try { localStorage.removeItem("kirana-store-v1"); } catch (e) {}
        appShell.hidden = true;
        authScreen.hidden = false;
    }
});

window.kiranaLogout = () => signOut(auth);

function createRecaptcha() {
    if (recaptchaVerifier) {
        recaptchaVerifier.clear();
        recaptchaVerifier = null;
    }
    recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", { size: "normal" });
    return recaptchaVerifier;
}

phoneForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const phoneNumber = phoneInput.value.replace(/\s+/g, "");

    if (!/^\+[1-9]\d{7,14}$/.test(phoneNumber)) {
        authMessage.textContent = "Enter a valid number with country code, e.g. +919876543210.";
        return;
    }

    sendOtpButton.disabled = true;
    sendOtpButton.textContent = "Sending...";

    try {
        authMessage.textContent = "Please complete the reCAPTCHA.";
        const verifier = createRecaptcha();
        confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, verifier);

        phoneForm.hidden = true;
        otpForm.hidden = false;
        otpInput.value = "";
        otpInput.focus();
        authMessage.textContent = "OTP sent. Please check your phone.";
    } catch (error) {
        console.error("OTP Error:", error);
        authMessage.textContent =
            error.code === "auth/invalid-phone-number" ? "Invalid phone number."
            : error.code === "auth/too-many-requests" ? "Too many attempts. Try again later."
            : error.code === "auth/unauthorized-domain" ? "This website address is not authorized in Firebase."
            : "Unable to send OTP. Please try again.";
        if (recaptchaVerifier) {
            recaptchaVerifier.clear();
            recaptchaVerifier = null;
        }
    } finally {
        sendOtpButton.disabled = false;
        sendOtpButton.textContent = "Send OTP";
    }
});

otpForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const otp = otpInput.value.trim();

    if (!/^\d{6}$/.test(otp)) {
        authMessage.textContent = "Enter a valid 6-digit OTP.";
        return;
    }
    if (!confirmationResult) {
        authMessage.textContent = "Please request an OTP first.";
        return;
    }

    verifyOtpButton.disabled = true;
    verifyOtpButton.textContent = "Verifying...";

    try {
        await confirmationResult.confirm(otp);
        authMessage.textContent = "Login successful!";
    } catch (error) {
        console.error("Verification Error:", error);
        authMessage.textContent =
            error.code === "auth/invalid-verification-code" ? "Incorrect OTP. Please try again."
            : error.code === "auth/code-expired" ? "OTP expired. Please request a new one."
            : "Verification failed. Please try again.";
    } finally {
        verifyOtpButton.disabled = false;
        verifyOtpButton.textContent = "Verify OTP";
    }
});

function resetOtpForm() {
    confirmationResult = null;
    otpForm.hidden = true;
    phoneForm.hidden = false;
    otpInput.value = "";
    authMessage.textContent = "Enter your phone number again.";
    if (recaptchaVerifier) {
        recaptchaVerifier.clear();
        recaptchaVerifier = null;
    }
}

document.getElementById("change-number-btn")?.addEventListener("click", resetOtpForm);
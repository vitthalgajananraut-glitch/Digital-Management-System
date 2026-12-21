import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
    initializeFirestore,
    persistentLocalCache,
    persistentMultipleTabManager
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAKdiYLRZsH4ZYrJ8nV0TIq3RmeSr8za7s",
    authDomain: "kirana-saas.firebaseapp.com",
    projectId: "kirana-saas",
    storageBucket: "kirana-saas.firebasestorage.app",
    messagingSenderId: "189652431089",
    appId: "1:189652431089:web:2bae2e41daed417a667950"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
});
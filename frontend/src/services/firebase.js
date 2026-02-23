// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBgS0lz47Kd73kfMzczGc9MdWCha5PN58M",
    authDomain: "accessibility-analyzer-ade90.firebaseapp.com",
    projectId: "accessibility-analyzer-ade90",
    storageBucket: "accessibility-analyzer-ade90.firebasestorage.app",
    messagingSenderId: "513202419111",
    appId: "1:513202419111:web:5dba657460d941b218b282",
    measurementId: "G-GF5GP08N0P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export { app, analytics };
export default app;

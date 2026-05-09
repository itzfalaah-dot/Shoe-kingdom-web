// Shoe Kingdom - Firebase Configuration
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCVxszlpXvHhZO6_vxeES4OUAJbZo56Fec",
  authDomain: "shoe-kingdom-ad257.firebaseapp.com",
  projectId: "shoe-kingdom-ad257",
  storageBucket: "shoe-kingdom-ad257.firebasestorage.app",
  messagingSenderId: "85982187024",
  appId: "1:85982187024:web:e86cb90bb544996e614495"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;

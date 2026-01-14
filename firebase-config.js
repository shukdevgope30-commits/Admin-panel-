// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDGgh_dTpQ0h0H7O9W70CrrH9i7aqSLyPQ",
  authDomain: "shukdev-b21bf.firebaseapp.com",
  databaseURL: "https://shukdev-b21bf-default-rtdb.firebaseio.com",
  projectId: "shukdev-b21bf",
  storageBucket: "shukdev-b21bf.firebasestorage.app",
  messagingSenderId: "1020961758439",
  appId: "1:1020961758439:web:ef9c29c7f7613a91351642",
  measurementId: "G-9KQ5E1FW0G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };
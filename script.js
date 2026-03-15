
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyAhZEXia2iYivZA7QCcWxkC_5qZP7XEkgc",
  authDomain: "simpleformproject-8674b.firebaseapp.com",
  projectId: "simpleformproject-8674b",
  storageBucket: "simpleformproject-8674b.firebasestorage.app",
  messagingSenderId: "745626555728",
  appId: "1:745626555728:web:4fa9b1d54efd536f4d8855",
  measurementId: "G-DPXHH3VFWK"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault(); 

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    try {
       
        await addDoc(collection(db, "contacts"), {
            name,
            email,
            message,
            timestamp: serverTimestamp()
        });

        alert("Form submitted successfully!");
        form.reset(); 

       
        document.activeElement.blur();

    } catch (error) {
        console.error("Error adding document: ", error);
        alert("Error submitting form.");
    }
});
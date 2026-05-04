import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDteVAkW5uDOr_NPgi1ifKE6BoFhpazaDo",
  authDomain: "mernai-f4ce0.firebaseapp.com",
  projectId: "mernai-f4ce0",
  storageBucket: "mernai-f4ce0.firebasestorage.app",
  messagingSenderId: "871243553677",
  appId: "1:871243553677:web:b5c40daee3c94f672bbbc4",
  measurementId: "G-66KCGR2L09"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
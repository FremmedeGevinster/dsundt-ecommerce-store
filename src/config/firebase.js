import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyCW92J9afwAC2ANBmcg-EDsTBPS7qWaV0Y",
  authDomain: "testing-project-6c6c2.firebaseapp.com",
  projectId: "testing-project-6c6c2",
  storageBucket: "testing-project-6c6c2.appspot.com",
  messagingSenderId: "64950433540",
  appId: "1:64950433540:web:a1660d666edfbcfc990251"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);

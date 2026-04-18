import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDALTxiQ13zgpva562tirWZX-2drWUf5K8",
  authDomain: "adv102-c03f2.firebaseapp.com",
  projectId: "adv102-c03f2",
  storageBucket: "adv102-c03f2.firebasestorage.app",
  messagingSenderId: "1004596393378",
  appId: "1:1004596393378:web:1e0df0d85551f709986efb",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
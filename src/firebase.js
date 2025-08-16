
import { initializeApp } from "firebase/app";
import{
    createUserWithEmailAndPassword,
    getAuth,
    signInWithEmailAndPassword,
    signOut} from "firebase/auth";
import {
    addDoc,
    collection,
    getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAbv1X-ZPpMlWYpcXVLz9Eei2VXOPiLH-4",
  authDomain: "netflix-clone-8b087.firebaseapp.com",
  projectId: "netflix-clone-8b087",
  storageBucket: "netflix-clone-8b087.firebasestorage.app",
  messagingSenderId: "1077834417015",
  appId: "1:1077834417015:web:bb133697c81413127a5772"
};


const apps= initializeApp(firebaseConfig);
const auth=getAuth(apps);
const db=getFirestore(apps);

const signup=async (name,email,password)=>{
try{
const res = await createUserWithEmailAndPassword(auth,email,password);
const user=res.user;
await addDoc(collection(db,"user"),{
    uid:user.uid,
    name,
    authProvider:"local",
    email,
});
}
catch(error){
console.log(error);
alert(error);
}
}

const login=async (email,password)=>{
   try{
const user_details= await signInWithEmailAndPassword(auth,email,password);
return user_details;
   }
   catch(error){
console.log(error);
return null;
   } 
}
const logout=()=>{
    signOut(auth);
}
export {auth, db, login, signup,logout};
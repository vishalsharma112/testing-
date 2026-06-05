import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth,       createUserWithEmailAndPassword,
        signInWithEmailAndPassword,signOut } from "firebase/auth";
import { getFirestore,addDoc,collection } from "firebase/firestore";
import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";

const firebaseConfig = {
  apiKey: "AIzaSyAf_Uc_K7gjQVPLwZI6dVQVUEtAcyyzLFs",
  authDomain: "netflix-clone-ef0d0.firebaseapp.com",
  projectId: "netflix-clone-ef0d0",
  storageBucket: "netflix-clone-ef0d0.firebasestorage.app",
  messagingSenderId: "84233338940",
  appId: "1:84233338940:web:74093144f5ccde16f4c339"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const analytics = getAnalytics(app);
// const navigate =useNavigate();

const signup =async(name,email,password)=>{
    try{
        //cretae user 
       const res =  await createUserWithEmailAndPassword(auth,email,password);
       const user = res.user;
       toast.success("User signed up and data added!") 
       await addDoc(collection(db,"user"),{
            uid:user.uid,
            name,
            authprovider:"local",
            email,
            password
       });
        // alert("User signed up and data added!")
    }catch(error){
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
        // alert(error);
    }
}
const login =async(email, password)=>{
    try {
        //  const userCredential =
        await signInWithEmailAndPassword(auth,email,password)
        //  console.log("User logged in:", userCredential.user);
    //   alert("Login successful!");
      toast.success("login successful")
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
 
    }
}
const logout =()=>{
    signOut(auth);
    toast.success("logout sucessfull")
}
export {auth,db,login ,signup,logout}
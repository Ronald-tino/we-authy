import {auth} from "../config/firebase"
import {createUserWithEmailAndPassword, signInWithPopup,signOut} from "firebase/auth"
import { useState } from "react"
import { googleProvider } from "../config/firebase"



export const Auth = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    
    const signIn = async() =>{
        try{
        await createUserWithEmailAndPassword(auth,email,password)
        }catch(error){
            console.log(error)
        }
    }
    const signInWithGoogle = async() =>{
        try{
        await signInWithPopup(auth,googleProvider)
        }catch(error){
            console.log(error)
        }
    }
    const logout = async() =>{
        try{
        await signOut(auth)
        }catch(error){
            console.log(error)
        }
    }
    return (
        <div>
            <h1>Auth</h1>
            <input 
                type="email" 
                placeholder="Email" 
                onChange={(e) => setEmail(e.target.value)} 
                value={email}
            />
            <input 
                type="password" 
                placeholder="Password" 
                onChange={(e) => setPassword(e.target.value)} 
                value={password} 
            />

            <button onClick={signIn}>Login</button>
            <button onClick={signInWithGoogle}>Login with Google</button>
            <button onClick={logout}>Logout</button>
        </div>
    )
}
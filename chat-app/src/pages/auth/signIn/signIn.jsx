import React, { useState } from "react";

import { signInWithEmailAndPassword } from "firebase/auth";
import { useDispatch } from "react-redux";
import { login } from "../../../slices/userSlice";
import { auth } from "../../../firebase/firebase";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();

  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      dispatch(
        login({
          uid: userCred.user.uid,
          email: userCred.user.email,
          displayName: userCred.user.displayName,
          photoURL: userCred.user.photoURL,
        })
      );
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSignIn} className="p-4 space-y-3">
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-2 border rounded"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full p-2 border rounded"
      />
      <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
        Sign In
      </button>
    </form>
  );
}

import React from "react";
import { useSelector } from "react-redux";
import { selectUser } from "./slices/userSlice";
// import SignIn from "./pages/auth/signIn";
// import SignUp from "./pages/auth/signUp";
// import Home from "./pages/Home";
import SignIn from "./pages/auth/SignIn/SignIn";
import SignUp from "./pages/auth/SignUp/SignUp";
import Home from "./pages/Home/home";

export default function App() {
  const user = useSelector(selectUser);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {user ? <Home /> : (
        <div className="space-y-6">
          <SignIn />
          <SignUp />
        </div>
      )}
    </div>
  );
}

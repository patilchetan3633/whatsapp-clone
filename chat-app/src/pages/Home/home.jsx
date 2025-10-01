import React from "react";
import { useDispatch } from "react-redux";
import ChatRoom from "./chatRoom";
import { logout } from "../../slices/userSlice";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";
import RoomList from "./roomList";

export default function Home() {
  const dispatch = useDispatch();

  const handleLogout = () => {
    signOut(auth).then(() => dispatch(logout()));
  };

  return (
    <div className="flex h-screen max-w-4xl mx-auto border rounded">
      <RoomList />
      <ChatRoom />
      <button
        onClick={handleLogout}
        className="absolute top-2 right-2 px-3 py-1 border rounded"
      >
        Logout
      </button>
    </div>
  );
}

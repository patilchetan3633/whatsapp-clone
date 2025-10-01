import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { db } from "../../firebase/firebase";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { selectUser } from "../../slices/userSlice";
import { setMessages, selectMessages } from "../../slices/chatSlice";
import { selectCurrentRoom } from "../../slices/roomSlice";

export default function ChatRoom() {
  const user = useSelector(selectUser);
  const currentRoom = useSelector(selectCurrentRoom);
  const messages = useSelector(selectMessages);
  const [formValue, setFormValue] = useState("");
  const dummy = useRef();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!currentRoom) return;

    const q = query(
      collection(db, "rooms", currentRoom.id, "messages"),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      dispatch(setMessages(msgs));
      dummy.current?.scrollIntoView({ behavior: "smooth" });
    });

    return () => unsubscribe();
  }, [dispatch, currentRoom]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!formValue.trim() || !currentRoom) return;

    await addDoc(collection(db, "rooms", currentRoom.id, "messages"), {
      text: formValue,
      createdAt: serverTimestamp(),
      uid: user.uid,
      displayName: user.displayName,
      photoURL: user.photoURL,
    });

    setFormValue("");
  };

  if (!currentRoom) {
    return <div className="flex-1 flex items-center justify-center">Select a room</div>;
  }

  return (
    <div className="flex flex-col flex-1">
      <header className="p-3 border-b font-bold">{currentRoom.name}</header>
      <main className="flex-1 overflow-y-auto p-3 space-y-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-end gap-2 ${
              msg.uid === user.uid ? "flex-row-reverse" : ""
            }`}
          >
            <img
              src={msg.photoURL || "https://www.gravatar.com/avatar/?d=mp"}
              alt="avatar"
              className="w-8 h-8 rounded-full"
            />
            <div
              className={`px-3 py-2 rounded-xl ${
                msg.uid === user.uid ? "bg-blue-500 text-white" : "bg-gray-200"
              }`}
            >
              <p className="text-xs opacity-70">{msg.displayName}</p>
              <p>{msg.text}</p>
            </div>
          </div>
        ))}
        <div ref={dummy}></div>
      </main>

      <form onSubmit={sendMessage} className="p-3 border-t flex gap-2">
        <input
          value={formValue}
          onChange={(e) => setFormValue(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-3 py-2 border rounded"
        />
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
          Send
        </button>
      </form>
    </div>
  );
}

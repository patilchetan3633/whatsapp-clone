// src/components/ChatWindow.jsx
import React, { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectCurrentRoom } from "../../slices/roomSlice";
import { selectUser } from "../../slices/userSlice";
import { selectMessages, setMessages, addMessageLocal, updateMessageLocal } from "../../slices/chatSlice";
import { db, rtdb, storage } from "../../firebase/firebase";
import {
  collection, query, orderBy, onSnapshot, addDoc, serverTimestamp, doc, updateDoc
} from "firebase/firestore";
import { ref as storeref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { ref as rtdbRef, set as rtdbSet, onDisconnect, onValue } from "firebase/database";
import { v4 as uuidv4 } from "uuid";

export default function ChatWindow() {
  const currentRoom = useSelector(selectCurrentRoom);
  const user = useSelector(selectUser);
  const messages = useSelector(selectMessages);
  const dispatch = useDispatch();
  const [text, setText] = useState("");
  const [typingUsers, setTypingUsers] = useState({});
  const dummy = useRef();

  // listen to room messages
  useEffect(() => {
    if (!currentRoom) return;
    const q = query(collection(db, "rooms", currentRoom.id, "messages"), orderBy("createdAt", "asc"));
    const unsub = onSnapshot(q, snap => {
      const msgs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      dispatch(setMessages(msgs));
      dummy.current?.scrollIntoView({ behavior: "smooth" });
    });
    return () => unsub();
  }, [currentRoom, dispatch]);

  // typing - Realtime DB: /typing/{roomId}/{userId} = true/false
  useEffect(() => {
    if (!currentRoom) return;
    const typingRef = rtdbRef(rtdb, `typing/${currentRoom.id}`);
    const unsub = onValue(typingRef, snapshot => {
      const val = snapshot.val() || {};
      setTypingUsers(val);
    });
    return () => unsub();
  }, [currentRoom]);

  const sendMessage = async (e) => {
    e?.preventDefault();
    if (!text.trim() || !currentRoom) return;

    const payload = {
      text: text.trim(),
      uid: user.uid,
      displayName: user.displayName,
      photoURL: user.photoURL || null,
      createdAt: serverTimestamp(),
      status: { sent: true, delivered: [], read: [] }
    };

    await addDoc(collection(db, "rooms", currentRoom.id, "messages"), payload);

    // update room lastMessage
    const roomDoc = doc(db, "rooms", currentRoom.id);
    await updateDoc(roomDoc, { lastMessage: payload.text, lastMessageAt: serverTimestamp() });

    setText("");
  };

  const uploadImage = async (file) => {
    if (!file || !currentRoom) return;
    const id = uuidv4();
    const storageRef = storeref(storage, `rooms/${currentRoom.id}/${id}-${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);
    uploadTask.on("state_changed",
      null,
      (err) => alert(err.message),
      async () => {
        const url = await getDownloadURL(uploadTask.snapshot.ref);
        await addDoc(collection(db, "rooms", currentRoom.id, "messages"), {
          imageUrl: url,
          uid: user.uid,
          displayName: user.displayName,
          photoURL: user.photoURL || null,
          createdAt: serverTimestamp(),
          status: { sent: true, delivered: [], read: [] }
        });
      }
    );
  };

  // typing toggler
  useEffect(() => {
    if (!currentRoom || !user) return;
    const path = `typing/${currentRoom.id}/${user.uid}`;
    const ref = rtdbRef(rtdb, path);
    // when unmount set false
    return () => { rtdbSet(rtdbRef(rtdb, path), false); };
  }, [currentRoom, user]);

  const handleTyping = (val) => {
    setText(val);
    if (!currentRoom || !user) return;
    const path = `typing/${currentRoom.id}/${user.uid}`;
    rtdbSet(rtdbRef(rtdb, path), !!val);
    // optionally set onDisconnect false to avoid stuck true
    onDisconnect(rtdbRef(rtdb, path)).set(false);
  };

  if (!currentRoom) return <div className="flex-1 flex items-center justify-center">Select a chat</div>;

  return (
    <div className="flex flex-col flex-1">
      <header className="p-3 border-b">
        <div className="font-bold">{currentRoom.name}</div>
        <div className="text-sm text-gray-500">
          {/* show online status of members or typing indicator */}
          {Object.keys(typingUsers).filter(uid => uid !== user.uid && typingUsers[uid]).length > 0
            ? "typing..."
            : "online"}
        </div>
      </header>

      <main className="flex-1 overflow-auto p-3 space-y-3">
        {messages.map(msg => (
          <Message key={msg.id} msg={msg} currentUid={user.uid} />
        ))}
        <div ref={dummy}></div>
      </main>

      <form onSubmit={sendMessage} className="p-3 border-t flex items-center gap-2">
        <input value={text} onChange={e => handleTyping(e.target.value)} placeholder="Type a message" className="flex-1 p-2 border rounded" />
        <input type="file" id="img" style={{ display: "none" }} onChange={e => uploadImage(e.target.files[0])} />
        <label htmlFor="img" className="px-3 py-2 border rounded cursor-pointer">📎</label>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
      </form>
    </div>
  );
}

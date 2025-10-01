// src/components/Sidebar.jsx
import React, { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp, where } from "firebase/firestore";
import { db } from "../../firebase/firebase";
import { useDispatch, useSelector } from "react-redux";
import { setRooms, setCurrentRoom, selectCurrentRoom } from "../../slices/roomSlice";
import { selectUser } from "../../slices/userSlice";

export default function Sidebar() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const currentRoom = useSelector(selectCurrentRoom);
  const [newName, setNewName] = useState("");
  const [search,setSearch] = useState("");

  useEffect(() => {
    // fetch rooms where user is a member
    const q = query(collection(db, "rooms"), orderBy("lastMessageAt", "desc"));
    const unsub = onSnapshot(q, snap => {
      const rooms = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      // filter client-side to show only joined rooms (or all if you want)
      const myRooms = rooms.filter(r => r.members?.includes(user.uid));
      dispatch(setRooms(myRooms));
    });
    return () => unsub();
  }, [dispatch, user.uid]);

  const createRoom = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    await addDoc(collection(db, "rooms"), {
      name: newName,
      isGroup: true,
      members: [user.uid],
      createdAt: serverTimestamp(),
      lastMessage: "",
      lastMessageAt: serverTimestamp(),
    });
    setNewName("");
  };

  return (
    <aside className="w-80 border-r flex flex-col">
      <div className="p-3 border-b">
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search or start new chat" className="w-full p-2 rounded"/>
      </div>

      <div className="flex-1 overflow-auto">
        {/* rooms will be displayed */}
        {/* you can add filtering by search */}
      </div>

      <form onSubmit={createRoom} className="p-3 border-t">
        <input value={newName} onChange={e=>setNewName(e.target.value)} placeholder="New group name" className="w-full p-2 rounded" />
        <button type="submit" className="mt-2 w-full bg-green-500 text-white p-2 rounded">Create Group</button>
      </form>
    </aside>
  );
}

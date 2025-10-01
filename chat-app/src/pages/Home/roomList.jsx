import React, { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  query,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { useDispatch, useSelector } from "react-redux";
import { setRooms, setCurrentRoom, selectRooms, selectCurrentRoom } from "../../slices/roomSlice";
import { db } from "../../firebase/firebase";


export default function RoomList() {
  const [roomName, setRoomName] = useState("");
  const rooms = useSelector(selectRooms);
  const currentRoom = useSelector(selectCurrentRoom);
  const dispatch = useDispatch();

  // Listen to room changes
  useEffect(() => {
    const q = query(collection(db, "rooms"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedRooms = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      dispatch(setRooms(fetchedRooms));
    });
    return () => unsubscribe();
  }, [dispatch]);

  // Add new room
  const createRoom = async (e) => {
    e.preventDefault();
    if (!roomName.trim()) return;

    await addDoc(collection(db, "rooms"), {
      name: roomName,
      createdAt: serverTimestamp(),
    });
    setRoomName("");
  };

  return (
    <div className="w-1/3 border-r h-full flex flex-col">
      <h2 className="p-3 font-bold border-b">Chat Rooms</h2>
      <div className="flex-1 overflow-y-auto">
        {rooms.map((room) => (
          <div
            key={room.id}
            onClick={() => dispatch(setCurrentRoom(room))}
            className={`p-3 cursor-pointer hover:bg-gray-200 ${
              currentRoom?.id === room.id ? "bg-gray-300" : ""
            }`}
          >
            {room.name}
          </div>
        ))}
      </div>

      <form onSubmit={createRoom} className="p-3 border-t flex gap-2">
        <input
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
          placeholder="New room name"
          className="flex-1 px-2 py-1 border rounded"
        />
        <button type="submit" className="px-3 py-1 bg-green-500 text-white rounded">
          +
        </button>
      </form>
    </div>
  );
}

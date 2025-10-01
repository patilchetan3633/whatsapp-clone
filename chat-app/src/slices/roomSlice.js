// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   currentRoom: null,
//   rooms: [],
// };

// const roomSlice = createSlice({
//   name: "room",
//   initialState,
//   reducers: {
//     setRooms: (state, action) => {
//       state.rooms = action.payload;
//     },
//     setCurrentRoom: (state, action) => {
//       state.currentRoom = action.payload;
//     },
//   },
// });

// export const { setRooms, setCurrentRoom } = roomSlice.actions;
// export const selectRooms = (state) => state.room.rooms;
// export const selectCurrentRoom = (state) => state.room.currentRoom;
// export default roomSlice.reducer;
// src/features/roomSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  rooms: [],
  currentRoom: null,
};

const roomSlice = createSlice({
  name: "room",
  initialState,
  reducers: {
    setRooms: (state, action) => { state.rooms = action.payload; },
    setCurrentRoom: (state, action) => { state.currentRoom = action.payload; },
  },
});

export const { setRooms, setCurrentRoom } = roomSlice.actions;
export const selectRooms = (s) => s.room.rooms;
export const selectCurrentRoom = (s) => s.room.currentRoom;
export default roomSlice.reducer;

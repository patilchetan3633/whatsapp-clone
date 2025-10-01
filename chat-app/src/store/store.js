// import { configureStore } from "@reduxjs/toolkit";
// import userReducer from "../slices/userSlice";
// import chatReducer from "../slices/chatSlice";
// import roomReducer from "../slices/roomSlice";

// export const store = configureStore({
//   reducer: {
//     user: userReducer,
//     chat: chatReducer,
//     room: roomReducer,
//   },
// });
// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../slices/userSlice";
import chatReducer from "../slices/chatSlice";
import roomReducer from "../slices/roomSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    chat: chatReducer,
    room: roomReducer,
  },
});

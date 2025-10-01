// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   messages: [],
// };

// const chatSlice = createSlice({
//   name: "chat",
//   initialState,
//   reducers: {
//     setMessages: (state, action) => {
//       state.messages = action.payload;
//     },
//     addMessage: (state, action) => {
//       state.messages.push(action.payload);
//     },
//   },
// });

// export const { setMessages, addMessage } = chatSlice.actions;
// export const selectMessages = (state) => state.chat.messages;
// export default chatSlice.reducer;
// src/features/chatSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  messages: [], // messages of current room
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setMessages: (state, action) => { state.messages = action.payload; },
    addMessageLocal: (state, action) => { state.messages.push(action.payload); },
    updateMessageLocal: (state, action) => {
      const idx = state.messages.findIndex(m => m.id === action.payload.id);
      if (idx >= 0) state.messages[idx] = { ...state.messages[idx], ...action.payload };
    }
  },
});

export const { setMessages, addMessageLocal, updateMessageLocal } = chatSlice.actions;
export const selectMessages = (state) => state.chat.messages;
export default chatSlice.reducer;

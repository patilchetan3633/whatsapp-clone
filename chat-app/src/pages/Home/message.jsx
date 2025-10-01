// src/components/Message.jsx
import React from "react";

export default function Message({ msg, currentUid }) {
  const isOwn = msg.uid === currentUid;
  const time = msg.createdAt && msg.createdAt.seconds ? new Date(msg.createdAt.seconds * 1000).toLocaleTimeString() : "";

  // simple status indicator: tick icons based on status arrays
  const deliveredCount = msg.status?.delivered?.length || 0;
  const readCount = msg.status?.read?.length || 0;

  return (
    <div className={`flex items-end gap-2 ${isOwn ? "flex-row-reverse" : ""}`}>
      <img src={msg.photoURL || "https://www.gravatar.com/avatar/?d=mp"} alt="a" className="w-8 h-8 rounded-full" />
      <div className={`p-3 rounded-xl max-w-xs ${isOwn ? "bg-blue-500 text-white" : "bg-gray-200"}`}>
        {msg.imageUrl && <img src={msg.imageUrl} alt="img" className="max-w-full rounded mb-2" />}
        <div>{msg.text}</div>
        <div className="text-xs mt-1 opacity-70 flex items-center justify-end gap-2">
          <span>{time}</span>
          {isOwn && (
            <span>
              {readCount > 0 ? "✓✓ (read)" : deliveredCount > 0 ? "✓✓" : "✓"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

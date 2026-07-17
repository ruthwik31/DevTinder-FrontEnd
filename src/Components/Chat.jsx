import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { BASE_URL } from "../utils/constants";

const Chat = ({ targetUser, currentUser, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [newMessageText, setNewMessageText] = useState("");
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  const fetchChatHistory = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/chat/${targetUser._id}`, {
        withCredentials: true,
      });
      if (res.data.success) {
        setMessages(res.data.messages);
      }
    } catch (error) {
      console.log("Error fetching chat history:", error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // Fetch old messages
    fetchChatHistory();

    // Establish WebSocket Connection
    // Since backend is on port 3000, we connect directly
    socketRef.current = io("http://localhost:3000", {
      withCredentials: true,
    });

    // Join unique chat room
    socketRef.current.emit("joinChat", {
      senderId: currentUser._id,
      receiverId: targetUser._id,
    });

    // Listen for incoming messages
    socketRef.current.on("messageReceived", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [targetUser._id, currentUser._id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessageText.trim()) return;

    // Send via socket
    socketRef.current.emit("sendMessage", {
      senderId: currentUser._id,
      receiverId: targetUser._id,
      text: newMessageText,
    });

    setNewMessageText("");
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-lg bg-base-300 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-gray-900 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 rounded-full border border-green-500/50">
              <img src={targetUser.photoURL} alt={targetUser.firstName} />
            </div>
          </div>
          <div className="text-left">
            <h3 className="font-bold text-white leading-tight">
              {targetUser.firstName} {targetUser.lastName}
            </h3>
            <span className="text-[10px] text-green-400 font-semibold tracking-wider uppercase">
              Connected Match
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="btn btn-circle btn-xs btn-ghost text-gray-400 hover:text-white"
        >
          ✕
        </button>
      </div>

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-base-300 scrollbar-thin scrollbar-thumb-gray-800">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-6">
            <span className="text-3xl mb-2">💬</span>
            <p className="text-sm font-semibold text-gray-450">Say hello to {targetUser.firstName}!</p>
            <p className="text-[11px] text-gray-500 max-w-xs mt-1">
              Start a conversation now and collaborate on your next big open-source project.
            </p>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isMe = msg.senderId === currentUser._id;
            return (
              <div
                key={msg._id || index}
                className={`chat ${isMe ? "chat-end" : "chat-start"}`}
              >
                <div className="chat-image avatar">
                  <div className="w-8 rounded-full border border-white/5">
                    <img
                      src={isMe ? currentUser.photoURL : targetUser.photoURL}
                      alt="avatar"
                    />
                  </div>
                </div>
                <div
                  className={`chat-bubble text-sm font-medium leading-relaxed rounded-2xl ${
                    isMe
                      ? "chat-bubble-primary text-white"
                      : "bg-gray-800 text-gray-200 border border-gray-700"
                  }`}
                >
                  {msg.text}
                </div>
                <div className="chat-footer opacity-40 text-[9px] mt-1">
                  {new Date(msg.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Send Input Footer */}
      <form
        onSubmit={handleSendMessage}
        className="p-3 bg-gray-900 border-t border-gray-800 flex gap-2"
      >
        <input
          type="text"
          value={newMessageText}
          onChange={(e) => setNewMessageText(e.target.value)}
          placeholder={`Message ${targetUser.firstName}...`}
          className="input input-bordered flex-1 rounded-2xl bg-base-300 text-white placeholder-gray-500 border-gray-800 focus:outline-none focus:border-primary text-sm"
        />
        <button
          type="submit"
          className="btn btn-primary rounded-2xl px-5 text-sm font-semibold"
          disabled={!newMessageText.trim()}
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default Chat;

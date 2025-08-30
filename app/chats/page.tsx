"use client";

import { motion } from "framer-motion";
import { Upload, Send } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function ChatPanel() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const textareaRef = useRef(null);
    const scrollRef = useRef(null);

    // useEffect(() => {
    //     const textarea = textareaRef.current;
    //     if (textarea) {
    //         textarea.style.height = "auto";
    //         textarea.style.height = textarea.scrollHeight + "px";
    //     }
    // }, [message]);

    // useEffect(() => {
    //     if (scrollRef.current) {
    //         scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    //     }
    // }, [messages]);

    const handleSend = async () => {
        if (!message.trim()) return;

        // const userMsg = { role: "user", content: message.trim() };
        // setMessages((prev) => [...prev, userMsg]);
        // setMessage("");
        // setLoading(true);

        // try {
        //     const res = await fetch("/api/chat", {
        //         method: "POST",
        //         headers: { "Content-Type": "application/json" },
        //         body: JSON.stringify({
        //             user_query: userMsg.content,
        //             file_name: selectedFile ? selectedFile.name : "ALL_FILES"
        //         }),
        //     });

        //     const data = await res.json();
        //     const aiMsg = {
        //         role: "assistant",
        //         content: data.reply || "No response available.",
        //     };

        //     setMessages((prev) => [...prev, aiMsg]);
        // } catch (err) {
        //     setMessages((prev) => [
        //         ...prev,
        //         { role: "assistant", content: "⚠️ Error fetching response." },
        //     ]);
        // } finally {
        //     setLoading(false);
        // }
    };


    const handleKeyDown = (e: { key: string; shiftKey: any; preventDefault: () => void; }) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <section className="w-full max-w-2xl h-[80vh] bg-white rounded-2xl flex flex-col shadow-xl overflow-hidden border border-gray-200">
                {/* Chat Header */}
                <div className="px-4 py-3 border-b border-gray-200 bg-blue-600 flex items-center justify-between">
                    <h2 className="text-base font-semibold text-white">Chat</h2>
                </div>

                {/* Messages */}
                <div
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto p-4 space-y-3 scroll-smooth bg-gray-50"
                >
                    {/* Example messages */}
                    {/* {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-xl whitespace-pre-wrap leading-relaxed 
              ${
                msg.role === "user"
                  ? "bg-blue-600 text-white self-end ml-auto"
                  : "bg-gray-200 text-gray-900 self-start"
              } min-w-[20%] max-w-[70%]`}
          >
            {msg.content}
          </div>
        ))} */}

                    {loading && (
                        <div className="flex items-center gap-2 text-gray-500">
                            <span className="dot w-2 h-2 bg-blue-400 rounded-full animate-bounce"></span>
                            <span className="dot w-2 h-2 bg-pink-400 rounded-full animate-bounce delay-150"></span>
                            <span className="dot w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
                        </div>
                    )}
                </div>

                {/* Input box */}
                <div className="px-4 pb-4 sticky bottom-0 left-1/2 bg-white">
                    <div className="flex items-center gap-2 rounded-full border border-gray-300 bg-gray-50 shadow-sm px-4 py-2">
                        <textarea
                            ref={textareaRef}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Type your message..."
                            className="flex-1 resize-none bg-transparent outline-none text-gray-900 placeholder-gray-500"
                            rows={1}
                        />
                        <button
                            onClick={handleSend}
                            disabled={!message.trim() || loading}
                            className="p-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <Send size={20} />
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );

}

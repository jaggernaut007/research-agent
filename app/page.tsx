"use client";

import { useChat } from "ai/react";
import { useEffect, useRef } from "react";

export default function Home() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/agent",
  });
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-4 md:p-24 bg-gray-50">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4">
          Multi-Agent System &nbsp;
          <code className="font-bold">Next.js + Vercel AI SDK</code>
        </p>
      </div>

      <div className="flex flex-col w-full max-w-3xl flex-grow my-8 overflow-hidden bg-white rounded-lg shadow-xl border border-gray-200">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-gray-500 mt-20">
              <h2 className="text-2xl font-bold mb-2">Welcome</h2>
              <p>Type a request to start the multi-agent workflow.</p>
              <p className="text-xs mt-4 opacity-70">Try: "Plan a 3-day trip to Tokyo"</p>
            </div>
          )}
          
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${
                m.role === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-lg px-4 py-3 ${
                  m.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                <div className="whitespace-pre-wrap prose prose-sm max-w-none">
                  {m.content}
                </div>
              </div>
              <span className="text-xs text-gray-400 mt-1">
                {m.role === "user" ? "You" : "Agents"}
              </span>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex items-start">
               <div className="bg-gray-50 border border-gray-200 text-gray-500 rounded-lg px-4 py-3 text-sm italic animate-pulse">
                 Agents are working...
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="flex gap-2">
            <input
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              value={input}
              onChange={handleInputChange}
              placeholder="Enter your request..."
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

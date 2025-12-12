"use client";

import { Sidebar } from "@/components/sidebar/sidebar";
import { ChatInterface } from "@/components/chat/chat-interface";

export default function Home() {
  return (
    <main className="flex h-screen bg-background grid-pattern">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <ChatInterface />
      </div>
    </main>
  );
}

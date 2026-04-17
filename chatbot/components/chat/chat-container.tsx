"use client"

import { useState, useRef, useEffect } from "react"
import { ChatHeader } from "./chat-header"
import { ChatMessage } from "./chat-message"
import { ChatInput } from "./chat-input"
import { ChatSuggestions } from "./chat-suggestions"
import { Sidebar } from "./sidebar"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

export function ChatContainer() {
  const [messages, setMessages] = useState<Message[]>([])
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeMenuItem, setActiveMenuItem] = useState("queries")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (message: string) => {
    if (!message.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: message,
    }

    setMessages((prev) => [...prev, userMessage])

    // Show loading message
    const loadingMessage: Message = {
      id: "loading",
      role: "assistant",
      content: "AI is thinking...",
    }

    setMessages((prev) => [...prev, loadingMessage])

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      })

      const data = await res.json()

      const aiMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: data.reply,
      }

      setMessages((prev) =>
        prev.filter((msg) => msg.id !== "loading").concat(aiMessage)
      )

    } catch (error) {
      setMessages((prev) =>
        prev.filter((msg) => msg.id !== "loading").concat({
          id: Date.now().toString(),
          role: "assistant",
          content: "Error connecting to AI",
        })
      )
    }
  }

  const handleNewChat = () => {
    setMessages([])
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        isCollapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        activeItem={activeMenuItem}
        onItemClick={setActiveMenuItem}
      />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <ChatHeader onNewChat={handleNewChat} />
        
        <main className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <ChatSuggestions onSelect={handleSend} />
          ) : (
            <div className="max-w-3xl mx-auto py-6">
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  role={message.role}
                  content={message.content}
                />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </main>
        
        <footer className="sticky bottom-0 p-4 pb-6 bg-gradient-to-t from-background via-background to-transparent">
          <div className="max-w-3xl mx-auto">
            <ChatInput onSend={handleSend} disabled={false} />
          </div>
        </footer>
      </div>
    </div>
  )
}
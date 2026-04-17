"use client"

import { cn } from "@/lib/utils"
import { Bot, User } from "lucide-react"

interface ChatMessageProps {
  role: "user" | "assistant"
  content: string
  isTyping?: boolean
}

export function ChatMessage({ role, content, isTyping }: ChatMessageProps) {
  const isUser = role === "user"

  return (
    <div
      className={cn(
        "flex gap-4 px-4 py-4 animate-in fade-in slide-in-from-bottom-2 duration-300",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-lg transition-transform hover:scale-105",
          isUser
            ? "bg-gradient-to-br from-primary/80 to-primary text-primary-foreground shadow-primary/20"
            : "bg-gradient-to-br from-accent/80 to-accent text-accent-foreground shadow-accent/20"
        )}
      >
        {isUser ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
      </div>

      {/* Message Bubble */}
      <div
        className={cn(
          "glass rounded-2xl px-5 py-4 max-w-[75%] transition-all duration-200 hover:shadow-lg",
          isUser
            ? "bg-primary/10 border-primary/25 rounded-tr-md"
            : "bg-secondary/40 border-secondary/30 rounded-tl-md"
        )}
      >
        {isTyping ? (
          <div className="flex items-center gap-2 py-1">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
            <span className="text-xs text-muted-foreground ml-2">AI is thinking...</span>
          </div>
        ) : (
          <p className="text-sm leading-relaxed text-foreground">{content}</p>
        )}
      </div>
    </div>
  )
}

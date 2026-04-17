"use client"

import { Button } from "@/components/ui/button"
import { Plus, History, Bot } from "lucide-react"

interface ChatHeaderProps {
  onNewChat: () => void
}

export function ChatHeader({ onNewChat }: ChatHeaderProps) {
  return (
    <header className="glass-strong sticky top-0 z-50 border-b border-border/20">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex flex-col">
          <h1 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary" />
            Smart Campus Assistant
          </h1>
          <p className="text-xs text-muted-foreground">Voice-Based Student Query Automation System</p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          >
            <History className="h-4 w-4" />
          </Button>
          <Button
            onClick={onNewChat}
            className="h-9 gap-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">New Chat</span>
          </Button>
        </div>
      </div>
    </header>
  )
}

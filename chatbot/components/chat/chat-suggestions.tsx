"use client"

import { Button } from "@/components/ui/button"
import { Calendar, BookOpen, MapPin, HelpCircle, GraduationCap } from "lucide-react"

interface ChatSuggestionsProps {
  onSelect: (suggestion: string) => void
}

const suggestions = [
  {
    icon: Calendar,
    label: "Class Schedule",
    prompt: "What are my classes for today?",
    color: "text-primary",
  },
  {
    icon: BookOpen,
    label: "Course Info",
    prompt: "Tell me about the Computer Science courses available",
    color: "text-accent",
  },
  {
    icon: MapPin,
    label: "Campus Navigation",
    prompt: "Where is the main library located?",
    color: "text-chart-4",
  },
  {
    icon: HelpCircle,
    label: "Student Support",
    prompt: "How do I apply for a scholarship?",
    color: "text-chart-2",
  },
]

export function ChatSuggestions({ onSelect }: ChatSuggestionsProps) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 px-4 py-12">
      {/* Hero Icon */}
      <div className="relative mb-10">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-accent shadow-2xl shadow-primary/40">
          <GraduationCap className="h-10 w-10 text-primary-foreground" />
        </div>
        <div className="absolute -inset-6 bg-gradient-to-r from-primary/30 to-accent/30 rounded-3xl blur-2xl -z-10 animate-pulse" />
        <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-green-500 border-3 border-background shadow-lg shadow-green-500/50" />
      </div>
      
      <h1 className="text-3xl font-bold text-foreground mb-3 text-center text-balance">
        Welcome to Smart Campus
      </h1>
      <p className="text-muted-foreground text-center mb-10 max-w-lg text-balance leading-relaxed">
        Your AI-powered campus assistant. Ask about courses, schedules, campus locations, or any student services.
      </p>
      
      {/* Suggestion Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl">
        {suggestions.map((suggestion) => (
          <Button
            key={suggestion.label}
            variant="outline"
            onClick={() => onSelect(suggestion.prompt)}
            className="glass h-auto flex-col items-start gap-3 p-5 rounded-xl border-border/30 hover:bg-primary/5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group"
          >
            <div className={`p-2.5 rounded-lg bg-secondary/50 ${suggestion.color} group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300`}>
              <suggestion.icon className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="text-left">
              <span className="text-sm font-semibold text-foreground block mb-1">{suggestion.label}</span>
              <span className="text-xs text-muted-foreground line-clamp-2">{suggestion.prompt}</span>
            </div>
          </Button>
        ))}
      </div>

      {/* Voice Hint */}
      <div className="mt-10 flex items-center gap-2 text-muted-foreground/60 text-sm">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/30 border border-border/20">
          <span className="text-primary">Tip:</span> Click the microphone to use voice input
        </span>
      </div>
    </div>
  )
}

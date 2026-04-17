"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Send, Mic, MicOff, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
}

// Type declaration for Web Speech API
interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean
  interimResults: boolean
  lang: string
  start: () => void
  stop: () => void
  onresult: ((event: SpeechRecognitionEvent) => void) | null
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null
  onend: (() => void) | null
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition
    webkitSpeechRecognition: new () => SpeechRecognition
  }
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState("")
  const [isListening, setIsListening] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const recognitionRef = useRef<SpeechRecognition | null>(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + "px"
    }
  }, [value])

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = false
        recognitionRef.current.lang = "en-US"

        recognitionRef.current.onresult = (event: SpeechRecognitionEvent) => {
          const transcript = event.results[0][0].transcript
          setValue((prev) => prev + (prev ? " " : "") + transcript)
        }

        recognitionRef.current.onerror = () => {
          setIsListening(false)
        }

        recognitionRef.current.onend = () => {
          setIsListening(false)
        }
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [])

  const startVoice = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      setIsListening(true)
      recognitionRef.current.start()
    }
  }, [isListening])

  const stopVoice = useCallback(() => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }, [isListening])

  const handleSubmit = () => {
    if (value.trim() && !disabled) {
      onSend(value.trim())
      setValue("")
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto"
      }
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="relative">
      <div className={cn(
        "glass-strong rounded-2xl p-1.5 transition-all duration-300",
        "focus-within:ring-2 focus-within:ring-primary/40 focus-within:shadow-lg focus-within:shadow-primary/10",
        isListening && "ring-2 ring-red-400/50 shadow-lg shadow-red-500/20"
      )}>
        <div className="flex items-end gap-3 px-4 py-3">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about courses, schedules, events, or campus info..."
            rows={1}
            disabled={disabled}
            className={cn(
              "flex-1 resize-none bg-transparent text-sm text-foreground placeholder:text-muted-foreground",
              "focus:outline-none min-h-[28px] max-h-[200px] py-1",
              "disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          />

          <div className="flex items-center gap-2 shrink-0">
            {/* Voice Input Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={isListening ? stopVoice : startVoice}
              className={cn(
                "h-10 w-10 rounded-xl transition-all duration-300",
                isListening 
                  ? "bg-red-500/20 text-red-400 hover:bg-red-500/30 animate-pulse shadow-lg shadow-red-500/20" 
                  : "text-muted-foreground hover:text-primary hover:bg-primary/10"
              )}
              title={isListening ? "Stop listening" : "Start voice input"}
            >
              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </Button>
            
            {/* Send Button */}
            <Button
              onClick={handleSubmit}
              disabled={!value.trim() || disabled}
              size="icon"
              className={cn(
                "h-10 w-10 rounded-xl transition-all duration-300",
                value.trim()
                  ? "bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/30"
                  : "bg-secondary/50 text-muted-foreground"
              )}
            >
              {value.trim() ? (
                <Send className="h-5 w-5" />
              ) : (
                <Sparkles className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>
      
      {/* Status indicator for voice */}
      {isListening && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 text-xs animate-pulse">
          Listening...
        </div>
      )}
      
      <p className="text-center text-xs text-muted-foreground/60 mt-3">
        Smart Campus AI can help with course info, schedules, and campus resources.
      </p>
    </div>
  )
}

"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send } from "lucide-react"

interface InputBarProps {
  onSendMessage: (message: string) => void
  isLoading: boolean
}

export default function InputBar({ onSendMessage, isLoading }: InputBarProps) {
  const [input, setInput] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    onSendMessage(input)
    setInput("")
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <div className="flex-1 relative">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything..."
          disabled={isLoading}
          className="h-12 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:border-white/30 shadow-lg transition-all duration-200 hover:bg-white/15"
        />
      </div>

      <Button
        type="submit"
        disabled={isLoading || !input.trim()}
        className="h-12 w-12 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 border-0 shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:hover:scale-100 active:scale-95"
      >
        <Send className="h-5 w-5" />
      </Button>
    </form>
  )
}

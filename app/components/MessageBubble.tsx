import { Bot, User } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

interface MessageBubbleProps {
  message: Message
  isAnimated?: boolean
}

export default function MessageBubble({ message, isAnimated = false }: MessageBubbleProps) {
  return (
    <div
      className={`flex gap-4 ${message.role === "user" ? "justify-end" : "justify-start"} ${
        isAnimated ? "animate-fade-in-up" : ""
      }`}
    >
      <div className={`flex gap-4 max-w-[85%] ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
        <div className="flex-shrink-0">
          {message.role === "user" ? (
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg flex items-center justify-center">
              <User className="h-5 w-5 text-white" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg flex items-center justify-center">
              <Bot className="h-5 w-5 text-blue-400" />
            </div>
          )}
        </div>

        <div
          className={`rounded-2xl p-4 shadow-lg transition-all duration-300 hover:shadow-xl ${
            message.role === "user"
              ? "bg-white/15 backdrop-blur-lg border border-white/20 text-white" // Light glass for user
              : "bg-black/20 backdrop-blur-lg border border-white/10 text-gray-100" // Dark glass for assistant
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap font-medium">{message.content}</p>
        </div>
      </div>
    </div>
  )
}

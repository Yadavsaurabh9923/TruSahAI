"use client"

import { useState } from "react"
import { Send, Mic, Globe } from "lucide-react"

export default function ChatPage() {
  const [message, setMessage] = useState("")

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-background mt-20 rounded-lg shadow-lg border border-border">

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-10 space-y-8">

        {/* Assistant */}
        <div className="flex items-start gap-3">
          <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl bg-muted flex items-center justify-center text-[10px] sm:text-xs font-semibold border border-border shrink-0">
            AI
          </div>

          <div className="max-w-[85%] sm:max-w-2xl bg-muted/80 border border-border px-4 sm:px-6 py-3 sm:py-4 rounded-2xl text-sm leading-relaxed shadow-sm">
            👋 Hello! I'm TruSahAI.  
            How can I help you today?
          </div>
        </div>

        {/* User */}
        <div className="flex justify-end items-start gap-3">
          <div className="max-w-[85%] sm:max-w-2xl bg-primary text-primary-foreground px-4 sm:px-6 py-3 sm:py-4 rounded-2xl text-sm leading-relaxed shadow-md">
            Can you explain how graph + vector search works?
          </div>

          <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl bg-primary/20 text-primary flex items-center justify-center text-[10px] sm:text-xs font-semibold border border-primary/30 shrink-0">
            Me
          </div>
        </div>

        {/* Assistant Response */}
        <div className="flex items-start gap-3">
          <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl bg-muted flex items-center justify-center text-[10px] sm:text-xs font-semibold border border-border shrink-0">
            AI
          </div>

          <div className="max-w-[85%] sm:max-w-2xl bg-muted/80 border border-border px-4 sm:px-6 py-3 sm:py-4 rounded-2xl text-sm leading-relaxed shadow-sm">
            Hybrid Graph + Vector Search combines semantic similarity 
            with structured relationships, allowing more accurate and 
            context-aware retrieval.
          </div>
        </div>

      </div>

      {/* Suggestions */}
      <div className="px-4 sm:px-8 pb-4 flex flex-wrap gap-2 sm:gap-3">
        {[
          "How does graph memory work?",
          "What makes TruSahAI different?",
          "Explain vector embeddings",
          "Show enterprise use cases"
        ].map((item) => (
          <button
            key={item}
            className="text-[11px] sm:text-xs px-3 sm:px-4 py-2 rounded-full border border-border bg-muted/80 hover:bg-muted transition"
          >
            {item}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="border-t border-border bg-background px-4 sm:px-8 py-4">
        <div className="flex items-center gap-3">

          {/* Tools */}
          <div className="flex gap-2 shrink-0">
            <button className="h-10 w-10 rounded-xl flex items-center justify-center hover:bg-muted transition">
              <Mic className="h-4 w-4 text-muted-foreground" />
            </button>

            <button className="h-10 w-10 rounded-xl flex items-center justify-center hover:bg-muted transition">
              <Globe className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>

          {/* Textarea */}
          <div className="flex-1">
            <textarea
              rows={1}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message TruSahAI..."
              className="w-full resize-none rounded-2xl border border-border bg-muted px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
            />
          </div>

          {/* Send */}
          <button className="h-11 w-11 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow hover:scale-105 transition shrink-0">
            <Send className="h-4 w-4" />
          </button>

        </div>
      </div>

    </div>
  )
}
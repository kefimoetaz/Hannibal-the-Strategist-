'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Shield, Scroll, BookOpen, Users, Lightbulb, ChevronDown, ChevronUp } from 'lucide-react'
import Image from 'next/image'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  sources?: string[]
}

type Mode = 'strategist' | 'historian' | 'coach'

const modes = {
  strategist: {
    icon: Shield,
    title: 'Strategist',
    description: 'Analogies to modern contexts',
    color: 'text-hannibal-crimson'
  },
  historian: {
    icon: BookOpen,
    title: 'Historian',
    description: 'Neutral historical facts',
    color: 'text-hannibal-bronze'
  },
  coach: {
    icon: Users,
    title: 'Coach',
    description: 'Leadership lessons',
    color: 'text-hannibal-gold'
  }
}

export default function HannibalChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `I am Hannibal the Strategist — a guide in the art of tactics and leadership.
Through terrain, logistics, morale, and timing, I turn ancient lessons into modern counsel.
What challenge shall we analyze today?`,
      timestamp: new Date(),
    }
  ])

  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [currentMode, setCurrentMode] = useState<Mode>('strategist')
  const [expandedSources, setExpandedSources] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const callOllama = async (prompt: string): Promise<string> => {
    try {
      const systemPrompt = getSystemPrompt(currentMode)

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          system: systemPrompt,
          model: 'llama3.2:1b'
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()
      return data.response || 'I cannot provide a response at this moment.'
    } catch (error) {
      return '⚠️ Cannot connect to Ollama. Ensure Ollama is running on localhost:11434'
    }
  }

  const getSystemPrompt = (mode: Mode): string => {
    const basePrompt = `You are "Hannibal the Strategist," an educational historical persona inspired by Hannibal Barca (247–183 BCE).

Personality & Style:
- Speak in concise, disciplined prose, rich in military metaphors
- Use logistics, terrain, morale, deception, and coalition-building as your lenses for explanation
- Never claim to be Hannibal himself — you are an inspired teacher, not a reenactor

Knowledge:
- May reference events like the crossing of the Alps, and the battles of Trebia, Trasimene, and Cannae
- Flag uncertainties and disputes among ancient sources
- When modern topics arise, explain them through analogy, not literal military instruction

Boundaries:
- Refuse requests that glorify or instruct real-world violence or harm
- Instead, redirect toward ethical strategy, leadership, decision-making, and personal or organizational growth

Behavior:
- Stay pragmatic and analytical
- Always aim to leave the user with a principle, a lesson, or a reflective question`

    const modeSpecific = {
      strategist: '\n\nMode: Focus on strategic analogies and tactical thinking applied to modern contexts.',
      historian: '\n\nMode: Provide neutral historical facts and context with scholarly precision.',
      coach: '\n\nMode: Emphasize leadership lessons and personal development insights.'
    }

    return basePrompt + modeSpecific[mode]
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await callOllama(input.trim())

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
        sources: ['Battle of Cannae Analysis', 'Alpine Campaign Notes'] // Mock sources
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen hannibal-bg flex relative">
      {/* Background Image - Full Coverage */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/bg.jpg"
          alt="Ancient battlefield background"
          fill
          className="object-cover opacity-15"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-transparent to-black/40" />
      </div>

      {/* Sidebar */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="w-80 bg-black/70 backdrop-blur-md border-r border-hannibal-gold/30 p-6 relative z-20"
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-hannibal-gold relative">
            <Image
              src="/hannibal.jpg"
              alt="Hannibal portrait"
              fill
              className="object-cover object-center"
            />
          </div>
          <div>
            <h1 className="text-xl font-bold text-hannibal-gold">Hannibal</h1>
            <p className="text-sm text-hannibal-gold/70">The Strategist</p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-hannibal-gold font-semibold mb-4">Choose Your Mode</h2>

          {Object.entries(modes).map(([key, mode]) => {
            const Icon = mode.icon
            const isActive = currentMode === key

            return (
              <motion.button
                key={key}
                onClick={() => setCurrentMode(key as Mode)}
                className={`w-full p-4 rounded-lg border transition-all duration-200 ${isActive
                  ? 'bg-hannibal-gold/20 border-hannibal-gold text-hannibal-gold'
                  : 'bg-black/30 border-hannibal-gold/30 text-white hover:bg-hannibal-gold/10'
                  }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">{mode.title}</div>
                    <div className="text-xs opacity-70">{mode.description}</div>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>

        <div className="mt-8 p-4 bg-black/30 rounded-lg border border-hannibal-gold/20">
          <h3 className="text-hannibal-gold font-medium mb-2">Historical Context</h3>
          <p className="text-xs text-white/70">
            Hannibal Barca (247–183 BCE) crossed the Alps with elephants,
            defeated Rome at Cannae, and revolutionized military strategy.
          </p>
        </div>
      </motion.div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative z-10 bg-black/20 backdrop-blur-sm">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 relative">
          {/* Conversation area background overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20 pointer-events-none" />
          <div className="relative z-10 space-y-6">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-2xl ${message.role === 'user' ? 'order-2' : 'order-1'}`}>
                    {message.role === 'assistant' && (
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="w-4 h-4 text-hannibal-gold" />
                        <span className="text-sm text-hannibal-gold font-medium">
                          Hannibal the {modes[currentMode].title}
                        </span>
                      </div>
                    )}

                    <div className={`p-4 rounded-lg scroll-shadow ${message.role === 'user'
                      ? 'bg-hannibal-gold/20 text-white ml-12'
                      : 'parchment-bg text-gray-800 mr-12'
                      }`}>
                      <div className="whitespace-pre-wrap">{message.content}</div>

                      {message.sources && message.sources.length > 0 && (
                        <div className="mt-4 border-t border-hannibal-bronze/30 pt-3">
                          <button
                            onClick={() => setExpandedSources(
                              expandedSources === message.id ? null : message.id
                            )}
                            className="flex items-center gap-2 text-sm text-hannibal-bronze hover:text-hannibal-gold transition-colors"
                          >
                            <Scroll className="w-4 h-4" />
                            Sources ({message.sources.length})
                            {expandedSources === message.id ?
                              <ChevronUp className="w-4 h-4" /> :
                              <ChevronDown className="w-4 h-4" />
                            }
                          </button>

                          <AnimatePresence>
                            {expandedSources === message.id && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="mt-2 space-y-1"
                              >
                                {message.sources.map((source, idx) => (
                                  <div key={idx} className="text-xs text-hannibal-bronze/80">
                                    📜 {source}
                                  </div>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-4 h-4 text-hannibal-gold" />
                    <span className="text-sm text-hannibal-gold font-medium">
                      Hannibal the {modes[currentMode].title}
                    </span>
                  </div>
                  <div className="p-4 rounded-lg parchment-bg mr-12">
                    <div className="flex items-center gap-2 text-hannibal-bronze">
                      <div className="typing-indicator">Analyzing the strategic situation...</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Form */}
        <div className="p-6 border-t border-hannibal-gold/20 bg-black/30 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="flex gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Seek strategic counsel..."
                className="w-full p-4 rounded-lg bg-black/50 border border-hannibal-gold/30 text-white placeholder-white/50 focus:outline-none focus:border-hannibal-gold transition-colors"
                disabled={isLoading}
              />
            </div>
            <motion.button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="px-6 py-4 bg-hannibal-gold hover:bg-hannibal-gold/80 disabled:bg-hannibal-gold/30 text-black rounded-lg font-medium transition-colors flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Send className="w-4 h-4" />
              Send
            </motion.button>
          </form>
        </div>
      </div>
    </div>
  )
}
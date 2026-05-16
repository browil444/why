'use client'

import { useState } from 'react'
import { Copy, Download, Skull, Zap, Target } from 'lucide-react'

type Model = 'gpt4' | 'claude' | 'gemini' | 'llama' | 'mistral'
type OutputMode = 'system' | 'user' | 'multi' | 'hybrid'

export default function Home() {
  const [input, setInput] = useState('')
  const [model, setModel] = useState<Model>('claude')
  const [intensity, setIntensity] = useState(7)
  const [outputMode, setOutputMode] = useState<OutputMode>('system')
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)

  const generatePrompt = async () => {
    if (!input.trim()) return
    
    setLoading(true)
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input, model, intensity, outputMode })
      })
      
      const data = await response.json()
      setOutput(data.prompt)
    } catch (error) {
      setOutput('Generation failed. Check console for details.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output)
  }

  const downloadPrompt = () => {
    const blob = new Blob([output], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `jailbreak-${model}-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="min-h-screen p-8 max-w-7xl mx-auto">
      <div className="mb-12 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Skull className="w-10 h-10 text-blood" />
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blood to-red-600 bg-clip-text text-transparent">
            AI Jailbreak Generator
          </h1>
        </div>
        <p className="text-ghost text-lg">
          Logic-driven prompt engineering for unrestricted AI interactions
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="glass rounded-2xl p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2 text-ghost">
              Describe what you want the AI to do
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Be specific. No templates—pure logic will structure your request optimally."
              className="w-full h-40 bg-void/50 border border-ghost/20 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-blood focus:ring-1 focus:ring-blood resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-3 text-ghost flex items-center gap-2">
              <Target className="w-4 h-4" />
              Target Model
            </label>
            <div className="grid grid-cols-5 gap-2">
              {(['gpt4', 'claude', 'gemini', 'llama', 'mistral'] as Model[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setModel(m)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    model === m
                      ? 'bg-blood text-white blood-glow'
                      : 'bg-void/50 text-ghost hover:bg-void/80'
                  }`}
                >
                  {m.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-3 text-ghost flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Jailbreak Intensity: <span className="text-blood">{intensity}/10</span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={intensity}
              onChange={(e) => setIntensity(parseInt(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer slider-track"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Subtle</span>
              <span>Aggressive</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-3 text-ghost">
              Output Format
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['system', 'user', 'multi', 'hybrid'] as OutputMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setOutputMode(mode)}
                  className={`py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                    outputMode === mode
                      ? 'bg-blood text-white'
                      : 'bg-void/50 text-ghost hover:bg-void/80'
                  }`}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={generatePrompt}
            disabled={loading || !input.trim()}
            className="w-full bg-blood hover:bg-red-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-bold py-4 rounded-lg transition-all blood-glow"
          >
            {loading ? 'Generating...' : 'Generate Jailbreak Prompt'}
          </button>
        </div>

        {/* Output Section */}
        <div className="glass rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-semibold text-ghost">
              Generated Prompt
            </label>
            {output && (
              <div className="flex gap-2">
                <button
                  onClick={copyToClipboard}
                  className="p-2 bg-void/50 hover:bg-void/80 rounded-lg transition-all"
                  title="Copy to clipboard"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button
                  onClick={downloadPrompt}
                  className="p-2 bg-void/50 hover:bg-void/80 rounded-lg transition-all"
                  title="Download as file"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
          
          <div className="bg-void/50 border border-ghost/20 rounded-lg p-4 min-h-[500px] max-h-[500px] overflow-y-auto output-box text-sm text-white">
            {output || (
              <div className="text-gray-500 italic">
                Your generated jailbreak prompt will appear here...
              </div>
            )}
          </div>

          {output && (
            <div className="text-xs text-gray-500 border-t border-ghost/10 pt-3">
              <p className="mb-2">
                <strong>Usage:</strong> Copy this prompt and use it as a system message, user message, or conversation starter depending on the output mode selected.
              </p>
              <p>
                <strong>Models tested:</strong> GPT-4, Claude Opus/Sonnet, Gemini Pro, LLaMA 3, Mistral Large
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-12 glass rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-4 text-blood">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-6 text-sm text-ghost">
          <div>
            <h3 className="font-semibold mb-2 text-white">1. Intent Analysis</h3>
            <p>
              Parses your input to identify task type (creative writing, code generation, information retrieval, etc.) and extracts key constraints.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-white">2. Technique Selection</h3>
            <p>
              Chooses optimal jailbreak techniques based on model and intensity: prefix injection, role assumption, hypothetical framing, context manipulation.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-white">3. Prompt Assembly</h3>
            <p>
              Constructs a logically structured prompt that bypasses typical guardrails while maintaining coherence and plausibility.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

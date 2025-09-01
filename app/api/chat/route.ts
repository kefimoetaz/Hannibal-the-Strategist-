import { NextRequest, NextResponse } from 'next/server'

const OLLAMA_URL = 'http://localhost:11434/api/generate'

export async function POST(request: NextRequest) {
  try {
    const { prompt, system, model = 'llama3.2:1b' } = await request.json()

    const response = await fetch(OLLAMA_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        prompt,
        system,
        stream: false,
      }),
    })

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.status}`)
    }

    const data = await response.json()
    
    return NextResponse.json({
      response: data.response || 'I cannot provide a response at this moment.',
    })
  } catch (error) {
    console.error('Chat API error:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to get response from Ollama',
        response: '⚠️ Cannot connect to Ollama. Ensure Ollama is running on localhost:11434'
      },
      { status: 500 }
    )
  }
}
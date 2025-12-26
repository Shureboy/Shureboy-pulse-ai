import { NextResponse } from 'next/server'
import { generateChatResponse } from '@/lib/openai'

export async function POST(request: Request) {
  try {
    // TODO: Add auth check
    // const session = await auth()
    // if (!session?.user?.id) {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    // }

    const body = await request.json()
    const { messages } = body

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Messages array is required' },
        { status: 400 }
      )
    }

    const response = await generateChatResponse(messages)

    return NextResponse.json({ response })
  } catch (error) {
    console.error('Error generating AI response:', error)
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    )
  }
}

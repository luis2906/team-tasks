import { NextResponse } from 'next/server'
import { MOCK_PEOPLE, ERROR_MESSAGES } from '@/lib/constants'

// GET /api/people - Fetch all people
export async function GET() {
  try {
    return NextResponse.json({ 
      success: true, 
      data: MOCK_PEOPLE 
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: ERROR_MESSAGES.FETCH_PEOPLE_FAILED },
      { status: 500 }
    )
  }
} 
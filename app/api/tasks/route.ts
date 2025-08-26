import { NextRequest, NextResponse } from 'next/server'
import { MOCK_PEOPLE, ERROR_MESSAGES, DEFAULT_TASK_STATUS, HTTP_STATUS } from '@/lib/constants'
import { Task, Person } from '@/types'
import { mockDataService } from '@/lib/services/mockDataService'

// GET /api/tasks - Fetch all tasks
export async function GET() {
  try {
    const tasks = mockDataService.getAllTasks()
    return NextResponse.json({ 
      success: true, 
      data: tasks 
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: ERROR_MESSAGES.FETCH_TASKS_FAILED },
      { status: HTTP_STATUS.INTERNAL_SERVER_ERROR }
    )
  }
}

// POST /api/tasks - Create new task
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, status = DEFAULT_TASK_STATUS, assignedToId } = body

    if (!title) {
      return NextResponse.json(
        { success: false, error: ERROR_MESSAGES.TITLE_REQUIRED },
        { status: HTTP_STATUS.BAD_REQUEST }
      )
    }

    const assignedTo = assignedToId 
      ? MOCK_PEOPLE.find((p: Person) => p.id === assignedToId) 
      : undefined

    const taskData: Omit<Task, 'id'> = {
      title,
      status,
      completed: status === 'done',
      createdAt: new Date().toISOString().split('T')[0],
      ...(assignedTo && { assignedTo })
    }

    const newTask = mockDataService.createTask(taskData)

    return NextResponse.json(
      { success: true, data: newTask },
      { status: HTTP_STATUS.CREATED }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: ERROR_MESSAGES.CREATE_TASK_FAILED },
      { status: HTTP_STATUS.INTERNAL_SERVER_ERROR }
    )
  }
} 
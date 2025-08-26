import { NextRequest, NextResponse } from 'next/server'
import { MOCK_PEOPLE, ERROR_MESSAGES, HTTP_STATUS } from '@/lib/constants'
import { Task, Person } from '@/types'
import { mockDataService } from '@/lib/services/mockDataService'

// GET /api/tasks/[id] - Get specific task
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const taskId = parseInt(id)
    const task = mockDataService.getTaskById(taskId)

    if (!task) {
      return NextResponse.json(
        { success: false, error: ERROR_MESSAGES.TASK_NOT_FOUND },
        { status: HTTP_STATUS.NOT_FOUND }
      )
    }

    return NextResponse.json({
      success: true,
      data: task
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: ERROR_MESSAGES.FETCH_TASKS_FAILED },
      { status: HTTP_STATUS.INTERNAL_SERVER_ERROR }
    )
  }
}

// PUT /api/tasks/[id] - Update specific task
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const taskId = parseInt(id)
    const body = await request.json()
    
    // Check if task exists
    const existingTask = mockDataService.getTaskById(taskId)
    if (!existingTask) {
      return NextResponse.json(
        { success: false, error: ERROR_MESSAGES.TASK_NOT_FOUND },
        { status: HTTP_STATUS.NOT_FOUND }
      )
    }

    // Prepare update data
    const updateData: Partial<Task> = { ...body }
    
    // Sync completed status with task status
    if (body.status) {
      updateData.completed = body.status === 'done'
    }

    // Handle person assignment
    if (body.assignedToId !== undefined) {
      if (body.assignedToId === null) {
        updateData.assignedTo = undefined
      } else {
        const assignedTo = MOCK_PEOPLE.find((p: Person) => p.id === body.assignedToId)
        if (assignedTo) {
          updateData.assignedTo = assignedTo
        }
      }
    }
    
    const updatedTask = mockDataService.updateTask(taskId, updateData)

    return NextResponse.json({
      success: true,
      data: updatedTask
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: ERROR_MESSAGES.UPDATE_TASK_FAILED },
      { status: HTTP_STATUS.INTERNAL_SERVER_ERROR }
    )
  }
}

// DELETE /api/tasks/[id] - Delete specific task
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const taskId = parseInt(id)
    
    const deletedTask = mockDataService.deleteTask(taskId)

    if (!deletedTask) {
      return NextResponse.json(
        { success: false, error: ERROR_MESSAGES.TASK_NOT_FOUND },
        { status: HTTP_STATUS.NOT_FOUND }
      )
    }

    return NextResponse.json({
      success: true,
      data: deletedTask
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: ERROR_MESSAGES.DELETE_TASK_FAILED },
      { status: HTTP_STATUS.INTERNAL_SERVER_ERROR }
    )
  }
} 
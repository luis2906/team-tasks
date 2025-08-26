import { Task } from '@/types'
import { Button } from '@/components/ui/button'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export default function TaskList({ tasks, onToggle, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No tasks yet. Create your first task!</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="flex items-center gap-3 p-4 border rounded-lg hover:shadow-sm transition-shadow"
        >
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
          />
          
          <div className="flex-1">
            <h3
              className={`font-medium ${
                task.completed 
                  ? 'line-through text-gray-500' 
                  : 'text-gray-900'
              }`}
            >
              {task.title}
            </h3>
            <p className="text-sm text-gray-500">
              Created: {new Date(task.createdAt).toLocaleDateString()}
            </p>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDelete(task.id)}
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            Delete
          </Button>
        </div>
      ))}
    </div>
  )
} 
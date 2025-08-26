import { TaskStatus, Person } from '@/types'

// API Endpoints
export const API_ENDPOINTS = {
  TASKS: '/api/tasks',
  PEOPLE: '/api/people',
  TASK_BY_ID: (id: number) => `/api/tasks/${id}`,
} as const

// Task Status Configuration
export const TASK_STATUSES: Record<TaskStatus, { 
  label: string; 
  color: string; 
  bgColor: string;
  borderColor: string;
}> = {
  'todo': {
    label: 'Todo',
    color: 'text-foreground',
    bgColor: 'bg-muted/50',
    borderColor: 'border-border',
  },
  'in-progress': {
    label: 'In Progress',
    color: 'text-foreground',
    bgColor: 'bg-blue-50 dark:bg-blue-950/20',
    borderColor: 'border-blue-200 dark:border-blue-800',
  },
  'done': {
    label: 'Done',
    color: 'text-foreground',
    bgColor: 'bg-green-50 dark:bg-green-950/20',
    borderColor: 'border-green-200 dark:border-green-800',
  },
} as const

// Kanban Column Configuration
export const KANBAN_COLUMNS = Object.entries(TASK_STATUSES).map(([status, config]) => ({
  status: status as TaskStatus,
  title: config.label,
  color: `${config.bgColor} ${config.borderColor}`,
}))

// Mock People Data
export const MOCK_PEOPLE: Person[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', avatar: '👨‍💻' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', avatar: '👩‍💼' },
  { id: 3, name: 'Mike Johnson', email: 'mike@example.com', avatar: '👨‍🎨' },
  { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', avatar: '👩‍🔬' },
] as const

// Default Values
export const DEFAULT_TASK_STATUS: TaskStatus = 'todo'

// UI Constants
export const UI_CONSTANTS = {
  // Layout Heights & Spacing
  KANBAN_HEIGHT: 'h-[calc(100vh-200px)]',
  NAVIGATION_HEIGHT: 'h-16',
  CONTAINER_MAX_WIDTH: 'max-w-7xl',
  
  // Animations & Transitions
  CARD_ANIMATION: 'transition-all duration-200',
  TRANSITION_COLORS: 'transition-colors',
  
  // Button Sizes
  BUTTON_SIZES: {
    SMALL: 'text-xs px-2 py-1 h-6',
    DEFAULT: 'h-9 px-4 py-2',
    LARGE: 'h-10 px-6 py-2',
  },
  
  // Icon Sizes
  ICON_SIZES: {
    SMALL: 'h-3 w-3',
    MEDIUM: 'h-4 w-4',
    LARGE: 'h-8 w-8',
    THEME_TOGGLE: 'h-[1.2rem] w-[1.2rem]',
  },
  
  // Avatar & Profile
  AVATAR_SIZE: 'w-8 h-8',
  
  // Spacing Utilities
  SPACING: {
    SMALL: 'gap-1',
    MEDIUM: 'gap-2',
    LARGE: 'gap-3',
    EXTRA_LARGE: 'gap-4',
  },
  
  // Common Flex Layouts
  FLEX_LAYOUTS: {
    CENTER: 'flex items-center justify-center',
    BETWEEN: 'flex items-center justify-between',
    CENTER_ITEMS: 'flex items-center',
    CENTER_GAP: 'flex items-center gap-2',
  },
  
  // Common Text Styles
  TEXT_STYLES: {
    NAV_LINK: 'text-muted-foreground hover:text-foreground px-3 py-2 rounded-md text-sm font-medium transition-colors',
    ERROR_MESSAGE: 'bg-destructive/10 border border-destructive/20 text-destructive px-3 py-2 rounded text-sm',
    MUTED_SMALL: 'text-xs text-muted-foreground',
    CARD_CONTENT: 'text-center p-6 bg-card border border-border rounded-lg shadow-sm',
  },
  
  // Form Elements
  FORM: {
    INPUT_BASE: 'w-full px-3 py-2 border border-border rounded-md shadow-sm bg-background text-foreground',
    INPUT_FOCUS: 'focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring',
    INPUT_DISABLED: 'disabled:opacity-50 disabled:cursor-not-allowed',
    LABEL: 'block text-sm font-medium text-foreground mb-2',
    SPACE_Y: 'space-y-4',
  },
  
  // Loading States
  LOADING: {
    SPINNER: 'w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin',
    OPACITY: 'opacity-70',
  },
} as const

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
  REQUEST_TIMEOUT: 408,
} as const

// Validation Constants
export const VALIDATION_LIMITS = {
  TASK_TITLE: {
    MIN: 1,
    MAX: 100,
    WARNING_THRESHOLD: 80,
  },
  PERSON_NAME: {
    MIN: 2,
    MAX: 50,
  },
  FORM_INPUT_MAX_LENGTH: 200,
  CHARACTER_WARNING_THRESHOLD: 180,
} as const

// Network Constants
export const NETWORK_CONFIG = {
  DEFAULT_TIMEOUT: 10000, // 10 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 second
} as const

// Error Messages
export const ERROR_MESSAGES = {
  FETCH_TASKS_FAILED: 'Failed to fetch tasks',
  CREATE_TASK_FAILED: 'Failed to create task',
  UPDATE_TASK_FAILED: 'Failed to update task',
  DELETE_TASK_FAILED: 'Failed to delete task',
  ASSIGN_PERSON_FAILED: 'Failed to assign person',
  FETCH_PEOPLE_FAILED: 'Failed to fetch people',
  TITLE_REQUIRED: 'Title is required',
  TASK_NOT_FOUND: 'Task not found',
} as const

// Success Messages
export const SUCCESS_MESSAGES = {
  TASK_CREATED: 'Task created successfully',
  TASK_UPDATED: 'Task updated successfully',
  TASK_DELETED: 'Task deleted successfully',
  PERSON_ASSIGNED: 'Person assigned successfully',
} as const 
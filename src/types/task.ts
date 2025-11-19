export type TaskStatus = 'backlog' | 'planning' | 'in_progress' | 'review' | 'done'

export type TaskPriority = 'low' | 'medium' | 'high'

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  estimation: number
  dueDate?: string
  tags: string[]
  createdAt: string
  comments: number
  attachments: number
}

export interface TaskColumnMeta {
  id: TaskStatus
  title: string
  subtitle: string
  accent: string
}

export interface TaskBoardState {
  tasks: Record<TaskStatus, Task[]>
  statuses: TaskStatus[]
}

export type DragKind = 'task' | 'column'

export interface DragContext {
  kind: DragKind
  taskId?: string
  fromStatus?: TaskStatus
  columnId?: TaskStatus
}

export const STATUS_METADATA: TaskColumnMeta[] = [
  {
    id: 'backlog',
    title: '机会池',
    subtitle: '待评估的需求',
    accent: 'accent.blue',
  },
  {
    id: 'planning',
    title: '规划中',
    subtitle: '需求拆解与排期',
    accent: 'accent.amber',
  },
  {
    id: 'in_progress',
    title: '开发中',
    subtitle: '正在执行的任务',
    accent: 'accent.violet',
  },
  {
    id: 'review',
    title: '评审中',
    subtitle: '等待验收/Review',
    accent: 'accent.rose',
  },
  {
    id: 'done',
    title: '已完成',
    subtitle: '进入归档的成果',
    accent: 'accent.emerald',
  },
]

export const PRIORITY_LABEL: Record<TaskPriority, string> = {
  low: '低',
  medium: '中',
  high: '高',
}

export const PRIORITY_COLOR: Record<TaskPriority, string> = {
  low: 'bg-emerald-500/15 text-emerald-500',
  medium: 'bg-amber-500/20 text-amber-500',
  high: 'bg-rose-500/15 text-rose-500',
}


import { computed } from 'vue'
import { defineStore } from 'pinia'
import { useStorage } from '@vueuse/core'
import { nanoid } from 'nanoid'
import type { Task, TaskBoardState, TaskColumnMeta, TaskPriority, TaskStatus } from '@/types/task'
import { STATUS_METADATA } from '@/types/task'

const STORAGE_KEY = 'smart-task-manager:v1'

const defaultTasks: Record<TaskStatus, Task[]> = {
  backlog: [
    {
      id: nanoid(),
      title: '梳理24Q1 OKR与业务目标',
      description: '同步产品/研发节奏，沉淀可追踪的度量指标',
      status: 'backlog',
      priority: 'high',
      estimation: 8,
      dueDate: new Date().toISOString(),
      tags: ['Planning', 'OKR'],
      createdAt: new Date().toISOString(),
      comments: 4,
      attachments: 2,
    },
  ],
  planning: [
    {
      id: nanoid(),
      title: 'AI 助手标签体系方案复盘',
      description: '输出数据透视表，复用在多端-智能助手模块',
      status: 'planning',
      priority: 'medium',
      estimation: 5,
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString(),
      tags: ['AI', 'Research'],
      createdAt: new Date().toISOString(),
      comments: 2,
      attachments: 1,
    },
  ],
  in_progress: [
    {
      id: nanoid(),
      title: '任务拖拽交互优化',
      description: '拆分指令式逻辑为自定义Hook，复用在看板与时间线',
      status: 'in_progress',
      priority: 'high',
      estimation: 3,
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString(),
      tags: ['UX', 'Kanban'],
      createdAt: new Date().toISOString(),
      comments: 6,
      attachments: 0,
    },
    {
      id: nanoid(),
      title: '主题系统变量梳理',
      description: '抽象语义化Token，统一Light/Dark模式',
      status: 'in_progress',
      priority: 'medium',
      estimation: 2,
      dueDate: undefined,
      tags: ['Design System'],
      createdAt: new Date().toISOString(),
      comments: 1,
      attachments: 0,
    },
  ],
  review: [
    {
      id: nanoid(),
      title: '任务持久化方案评审',
      description: 'Pinia + Storage 双写策略风险评估',
      status: 'review',
      priority: 'medium',
      estimation: 1,
      dueDate: undefined,
      tags: ['Architecture'],
      createdAt: new Date().toISOString(),
      comments: 3,
      attachments: 0,
    },
  ],
  done: [
    {
      id: nanoid(),
      title: '看板性能 Profiling',
      description: '首屏加载拆包 & 首次渲染压测报告',
      status: 'done',
      priority: 'low',
      estimation: 2,
      dueDate: undefined,
      tags: ['Performance'],
      createdAt: new Date().toISOString(),
      comments: 5,
      attachments: 2,
    },
  ],
}

const defaultState: TaskBoardState = {
  statuses: STATUS_METADATA.map((meta) => meta.id),
  tasks: defaultTasks,
}

function ensureStorage() {
  if (typeof window === 'undefined') {
    return undefined
  }
  return window.localStorage
}

export const useTaskStore = defineStore('task-board', () => {
  const board = useStorage<TaskBoardState>(STORAGE_KEY, defaultState, ensureStorage(), {
    mergeDefaults: true,
  })

  STATUS_METADATA.forEach((meta) => {
    if (!board.value.tasks[meta.id]) {
      board.value.tasks[meta.id] = []
    }
  })

  const metrics = computed(() => {
    const total = board.value.statuses.reduce((acc, status) => acc + board.value.tasks[status].length, 0)
    const done = board.value.tasks.done.length
    const completion = total === 0 ? 0 : Math.round((done / total) * 100)

    return {
      total,
      done,
      completion,
      running: board.value.tasks.in_progress.length,
    }
  })

  const listByStatus = computed(() => board.value.tasks)
  const columns = computed(() =>
    board.value.statuses.map((status) => {
      const fallback: TaskColumnMeta = {
        id: status,
        title: status,
        subtitle: '',
        accent: 'accent.blue',
      }
      return STATUS_METADATA.find((meta) => meta.id === status) ?? fallback
    })
  )

  function findTask(taskId: string) {
    for (const status of board.value.statuses) {
      const list = board.value.tasks[status]
      const index = list.findIndex((task) => task.id === taskId)
      if (index >= 0) {
        const task = list[index]
        if (!task) continue
        return { task, status, index, list }
      }
    }
    return null
  }

  function addTask(payload: {
    title: string
    description: string
    status: TaskStatus
    priority: TaskPriority
    estimation?: number
    dueDate?: string
    tags?: string[]
  }) {
    const task: Task = {
      id: nanoid(),
      title: payload.title,
      description: payload.description,
      status: payload.status,
      priority: payload.priority,
      estimation: payload.estimation ?? 1,
      dueDate: payload.dueDate,
      tags: payload.tags ?? [],
      createdAt: new Date().toISOString(),
      comments: 0,
      attachments: 0,
    }

    board.value.tasks[payload.status].unshift(task)
  }

  function updateTask(taskId: string, patch: Partial<Omit<Task, 'id'>>) {
    const located = findTask(taskId)
    if (!located) return

    Object.assign(located.task, patch)
  }

  function moveTask(taskId: string, toStatus: TaskStatus, targetIndex?: number) {
    const located = findTask(taskId)
    if (!located) return

    const { task, list } = located
    list.splice(located.index, 1)

    task.status = toStatus
    const targetList = board.value.tasks[toStatus]
    if (targetIndex === undefined || targetIndex < 0 || targetIndex > targetList.length) {
      targetList.push(task)
    } else {
      targetList.splice(targetIndex, 0, task)
    }
  }

  function reorderTaskWithin(status: TaskStatus, from: number, to: number) {
    const list = board.value.tasks[status]
    if (!list[from]) return
    const [task] = list.splice(from, 1)
    if (!task) return
    list.splice(to, 0, task)
  }

  function reorderStatuses(sourceId: TaskStatus, targetId: TaskStatus) {
    const statuses = board.value.statuses
    const sourceIndex = statuses.indexOf(sourceId)
    const targetIndex = statuses.indexOf(targetId)

    if (sourceIndex < 0 || targetIndex < 0) return
    const [status] = statuses.splice(sourceIndex, 1)
    if (!status) return
    statuses.splice(targetIndex, 0, status)
  }

  function removeTask(taskId: string) {
    const located = findTask(taskId)
    if (!located) return
    located.list.splice(located.index, 1)
  }

  return {
    board,
    columns,
    listByStatus,
    metrics,
    addTask,
    updateTask,
    moveTask,
    reorderTaskWithin,
    reorderStatuses,
    removeTask,
  }
})


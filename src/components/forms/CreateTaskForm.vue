<script setup lang="ts">
import { reactive } from 'vue'
import type { TaskPriority, TaskStatus } from '@/types/task'
import { useTaskStore } from '@/stores/taskStore'

const props = defineProps<{
  status: TaskStatus
}>()

const emit = defineEmits<{
  (e: 'submitted'): void
  (e: 'cancel'): void
}>()

const taskStore = useTaskStore()

const form = reactive({
  title: '',
  description: '',
  priority: 'medium' as TaskPriority,
  estimation: 1,
  dueDate: '',
  tags: '',
})

function reset() {
  form.title = ''
  form.description = ''
  form.priority = 'medium'
  form.estimation = 1
  form.dueDate = ''
  form.tags = ''
}

function handleSubmit() {
  if (!form.title.trim()) {
    return
  }

  taskStore.addTask({
    title: form.title.trim(),
    description: form.description.trim() || '快速补充补充描述',
    status: props.status,
    priority: form.priority,
    estimation: form.estimation,
    dueDate: form.dueDate || undefined,
    tags: form.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean),
  })

  emit('submitted')
  reset()
}
</script>

<template>
  <form class="space-y-4 rounded-2xl border border-dashed border-brand/40 bg-brand/5 p-4" @submit.prevent="handleSubmit">
    <div class="space-y-2">
      <label class="text-xs font-semibold uppercase tracking-[0.3em] text-text-subtle">标题</label>
      <input
        v-model="form.title"
        type="text"
        required
        placeholder="例如：交互稿件评审"
        class="w-full rounded-xl border border-white/10 bg-surface/50 px-3 py-2 text-sm text-text focus:border-brand focus:ring-0"
      />
    </div>

    <div class="space-y-2">
      <label class="text-xs font-semibold uppercase tracking-[0.3em] text-text-subtle">描述</label>
      <textarea
        v-model="form.description"
        rows="3"
        placeholder="补充场景、交付物或所需资源"
        class="w-full rounded-xl border border-white/10 bg-surface/50 px-3 py-2 text-sm text-text focus:border-brand focus:ring-0"
      ></textarea>
    </div>

    <div class="grid gap-3 sm:grid-cols-2">
      <div class="space-y-2">
        <label class="text-xs font-semibold uppercase tracking-[0.3em] text-text-subtle">优先级</label>
        <select
          v-model="form.priority"
          class="w-full rounded-xl border border-white/10 bg-surface/50 px-3 py-2 text-sm text-text focus:border-brand focus:ring-0"
        >
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </select>
      </div>
      <div class="space-y-2">
        <label class="text-xs font-semibold uppercase tracking-[0.3em] text-text-subtle">预估 Story Point</label>
        <input
          v-model.number="form.estimation"
          type="number"
          min="1"
          class="w-full rounded-xl border border-white/10 bg-surface/50 px-3 py-2 text-sm text-text focus:border-brand focus:ring-0"
        />
      </div>
    </div>

    <div class="grid gap-3 sm:grid-cols-2">
      <div class="space-y-2">
        <label class="text-xs font-semibold uppercase tracking-[0.3em] text-text-subtle">截止</label>
        <input
          v-model="form.dueDate"
          type="date"
          class="w-full rounded-xl border border-white/10 bg-surface/50 px-3 py-2 text-sm text-text focus:border-brand focus:ring-0"
        />
      </div>
      <div class="space-y-2">
        <label class="text-xs font-semibold uppercase tracking-[0.3em] text-text-subtle">标签</label>
        <input
          v-model="form.tags"
          type="text"
          placeholder="逗号分隔，如：Design,API"
          class="w-full rounded-xl border border-white/10 bg-surface/50 px-3 py-2 text-sm text-text focus:border-brand focus:ring-0"
        />
      </div>
    </div>

    <div class="flex justify-end gap-3">
      <button
        type="button"
        class="rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-text-secondary hover:bg-white/5"
        @click="emit('cancel')"
      >
        取消
      </button>
      <button
        type="submit"
        class="rounded-xl bg-gradient-to-r from-brand to-brand-soft px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand/30"
      >
        添加任务
      </button>
    </div>
  </form>
</template>


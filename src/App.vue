<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import TaskBoard from './components/TaskBoard.vue'

const highlights = [
  {
    title: '拖拽交互',
    description: '自定义 Hook 管理任务与列的拖入拖出，简化复杂交互逻辑。',
  },
  {
    title: '状态管理',
    description: 'Pinia + 本地存储双写，自带任务模板与实时指标。',
  },
  {
    title: '主题系统',
    description: 'CSS 变量 + Tailwind 驱动的明暗主题，跨组件复用。',
  },
  {
    title: '性能优化',
    description: 'Vite 动态分包、按需加载，首屏渲染更轻量。',
  },
]
</script>

<template>
  <div class="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.12),_transparent)]">
    <div class="mx-auto max-w-6xl space-y-10 px-4 py-10 lg:py-16">
      <AppHeader />
      <TaskBoard />

      <section class="rounded-3xl border border-white/5 bg-surface/60 p-8 shadow-inner">
        <p class="section-heading">技术亮点</p>
        <div class="mt-6 grid gap-4 md:grid-cols-2">
          <article
            v-for="item in highlights"
            :key="item.title"
            class="rounded-2xl border border-white/5 bg-surface-elevated/70 p-5 text-sm text-text-secondary transition hover:border-brand/60 hover:text-text"
          >
            <p class="text-base font-semibold text-text">{{ item.title }}</p>
            <p class="mt-2 leading-relaxed">
              {{ item.description }}
            </p>
          </article>
        </div>
      </section>
    </div>
  </div>
</template>

# 智能任务管理系统

一个基于 **Vue 3 + TypeScript + Pinia + Vite + Tailwind CSS** 打造的现代化 Web 看板，聚焦多团队的任务流转、拖拽交互与主题能力。

## ✨ 亮点能力

- **Vue3 Composition API + TS**：沉淀 Task、Column 等核心类型，保证组件通信与 store 操作的类型安全。
- **Pinia 全局状态**：将任务以 `Record<TaskStatus, Task[]>` 组织，配合 `useStorage` 做本地持久化，持久化 + 状态管理一体化。
- **自定义拖拽 Hook**：`useDragAndDrop` 统一封装 dragstart/over/drop 逻辑，任务卡片与列都可复用，交互更直观。
- **响应式主题系统**：CSS 变量 + Tailwind 结合，实现语义化 Token，支持明暗模式无缝切换。
- **Vite 工程优化**：配置按需分包（vendor / utilities）、SourceMap，兼顾开发体验与上线构建。
- **数据持久化**：默认提供示例数据，所有操作实时写入 LocalStorage，刷新后状态不丢失。

## 🧱 技术栈

- Vue 3 + `<script setup>`
- TypeScript 严格模式
- Pinia + @vueuse/core（`useStorage`, `useDark`）
- Tailwind CSS 3 + CSS 变量 + `@tailwindcss/forms`
- Vite 7

## 📁 目录速览

```
src/
├── components/           # AppHeader、TaskBoard、TaskColumn 等 UI 模块
│   └── forms/            # 任务创建表单
├── hooks/useDragAndDrop  # 拖拽逻辑复用
├── stores/taskStore      # Pinia Store + 持久化
├── types/task            # Task/Column 类型与常量
└── style.css             # Tailwind 指令 + 主题 Token
```

## 🚀 使用方式

```bash
npm install
npm run dev
# or
npm run build && npm run preview
```

## 📌 后续可以扩展

- 接入真实后端 API，同步任务进度
- 加入成员/权限系统
- 移动端拖拽与离线包支持
- 自动化测试（组件 + e2e）

欢迎按需拓展，或将其作为团队内项目模板继续演进。👍

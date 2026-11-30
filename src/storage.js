const STORAGE_KEY = 'tasks'

const isTask = (value) =>
  Number.isSafeInteger(value?.id) &&
  typeof value.text === 'string' &&
  typeof value.done === 'boolean'

// 保存データがない、または壊れている場合は空の一覧で始める
export function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    const tasks = saved ? JSON.parse(saved) : []
    return Array.isArray(tasks) ? tasks.filter(isTask) : []
  } catch (error) {
    console.warn('タスクを読み込めませんでした', error)
    return []
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch (error) {
    console.warn('タスクを保存できませんでした', error)
  }
}

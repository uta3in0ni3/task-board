import { useEffect, useRef, useState } from 'react'
import TaskForm from './TaskForm.jsx'
import TaskItem from './TaskItem.jsx'
import { loadTasks, saveTasks } from './storage.js'

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  // 復元したタスクとIDが重複しないよう、最大のIDの次から採番する
  const nextId = useRef(Math.max(0, ...tasks.map((task) => task.id)) + 1)

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = (text) => {
    const id = nextId.current++
    setTasks((prev) => [...prev, { id, text, done: false }])
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    )
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const doneCount = tasks.filter((task) => task.done).length

  return (
    <main className="board">
      <h1>タスクボード</h1>
      <TaskForm onAdd={addTask} />
      {tasks.length === 0 ? (
        <p className="empty">タスクはまだありません</p>
      ) : (
        <>
          <p className="summary">
            {tasks.length}件中 {doneCount}件完了
          </p>
          <ul className="task-list">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))}
          </ul>
        </>
      )}
    </main>
  )
}

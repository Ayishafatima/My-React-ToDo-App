
import { useEffect, useState } from "react";
import "./App.css";

const starterTasks = [];

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("my-todo-tasks");
      return savedTasks ? JSON.parse(savedTasks) : starterTasks;
    } catch {
      return starterTasks;
    }
  });

  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    localStorage.setItem("my-todo-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    const trimmedTask = newTask.trim();

    if (!trimmedTask) return;

    const task = {
      id: Date.now(),
      text: trimmedTask,
    };

    setTasks((previousTasks) => [...previousTasks, task]);
    setNewTask("");
  }

  function deleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  }

  function startEditing(task) {
    setEditingId(task.id);
    setEditText(task.text);
  }

  function saveEdit(id) {
    const trimmedText = editText.trim();

    if (!trimmedText) return;

    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id ? { ...task, text: trimmedText } : task
      )
    );

    setEditingId(null);
    setEditText("");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditText("");
  }

  function handleAddKeyDown(event) {
    if (event.key === "Enter") addTask();
  }

  return (
    <main className="todo-page">
      <div className="decoration decoration-one">✦</div>
      <div className="decoration decoration-two">✧</div>
      <div className="decoration decoration-three">✿</div>
      <div className="decoration decoration-four">✦</div>
      <div className="decoration decoration-five">♡</div>
      <div className="decoration decoration-six">✧</div>

      <section className="todo-card">
        <header className="todo-header">
          <div className="butterfly">🦋</div>

          <h1>My To-Do List</h1>

          <p>Organize your tasks. Stay productive.</p>

          <div className="bow">୨୧</div>
        </header>

        <section className="add-section">
          <h2><span>✦</span> Add a New Task</h2>

          <input
            type="text"
            placeholder="What needs to be done?"
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            onKeyDown={handleAddKeyDown}
            aria-label="New task"
          />

          <button className="add-button" onClick={addTask}>
            + Add Task
          </button>
        </section>

        <section className="tasks-section">
          <div className="tasks-heading">
            <h2><span>✦</span> My Tasks</h2>

            <span className="task-count">
              {tasks.length} {tasks.length === 1 ? "Task" : "Tasks"}
            </span>
          </div>

          <div className="task-list">
            {tasks.length === 0 ? (
              <div className="empty-message">
                ✿ Your task list is waiting for a little magic!
              </div>
            ) : (
              tasks.map((task) => (
                <article className="task-item" key={task.id}>
                  {editingId === task.id ? (
                    <div className="edit-area">
                      <input
                        className="edit-input"
                        value={editText}
                        onChange={(event) => setEditText(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") saveEdit(task.id);
                          if (event.key === "Escape") cancelEdit();
                        }}
                        autoFocus
                        aria-label="Edit task"
                      />

                      <div className="task-actions">
                        <button
                          className="edit-button"
                          onClick={() => saveEdit(task.id)}
                        >
                          Save
                        </button>

                        <button
                          className="delete-button"
                          onClick={cancelEdit}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="task-text">{task.text}</p>

                      <div className="task-actions">
                        <button
                          className="edit-button"
                          onClick={() => startEditing(task)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => deleteTask(task.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </article>
              ))
            )}
          </div>
        </section>

        <footer className="todo-footer">
          Made with love and a little magic <span>♡</span>
        </footer>
      </section>
    </main>
  );
}

export default App;

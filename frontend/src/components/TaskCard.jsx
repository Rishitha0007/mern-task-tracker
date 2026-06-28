function TaskCard({ task, deleteTask, editTask }) {
  return (
    <div className="task-card">
      <div className="task-header">
        <h3>{task.title}</h3>

        <span
          className={
            task.status === "Completed"
              ? "status completed"
              : "status pending"
          }
        >
          {task.status}
        </span>
      </div>

      <p className="task-description">
        {task.description || "No description provided"}
      </p>

      <div className="task-buttons">
        <button
          className="edit-btn"
          onClick={() => editTask(task)}
        >
          ✏️ Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTask(task._id)}
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
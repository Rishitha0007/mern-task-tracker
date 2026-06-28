function TaskCard({ task, deleteTask }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        marginBottom: "15px",
        borderRadius: "8px",
      }}
    >
      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>
        <strong>Status:</strong> {task.status}
        <button
  onClick={() => deleteTask(task._id)}
  style={{
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
  }}
>
  🗑 Delete
</button>
      </p>
    </div>
  );
}

export default TaskCard;
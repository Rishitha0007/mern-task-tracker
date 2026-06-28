import { useState, useEffect } from "react";
import API from "../services/api";

function TaskForm({ fetchTasks, editingTask, setEditingTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");

  // Fill the form when editing a task
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setStatus(editingTask.status);
    }
  }, [editingTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Task title is required");
      return;
    }

    try {
      if (editingTask) {
        // UPDATE TASK
        await API.put(`/tasks/${editingTask._id}`, {
          title,
          description,
          status,
        });

        alert("Task updated successfully!");
        setEditingTask(null);
      } else {
        // ADD TASK
        await API.post("/tasks", {
          title,
          description,
          status,
        });

        alert("Task added successfully!");
      }

      await fetchTasks();

      setTitle("");
      setDescription("");
      setStatus("Pending");
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editingTask ? "Edit Task" : "Add New Task"}</h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <select
  value={status}
  onChange={(e) => setStatus(e.target.value)}
>
  <option value="Pending">Pending</option>
  <option value="Completed">Completed</option>
</select>

    

      <button type="submit">
        {editingTask ? "Update Task" : "Add Task"}
      </button>

      {editingTask && (
        <button
          type="button"
          onClick={() => {
            setEditingTask(null);
            setTitle("");
            setDescription("");
            setStatus("Pending");
          }}
          style={{ marginLeft: "10px" }}
        >
          Cancel
        </button>
      )}
    </form>
  );
}

export default TaskForm;
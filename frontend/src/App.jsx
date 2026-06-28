import { useEffect, useState } from "react";
import API from "./services/api";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);
  const deleteTask = async (id) => {
  try {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  } catch (error) {
    console.error("Error deleting task:", error);
  }
};

  return (
    <div style={{ padding: "30px" }}>
      <h1>📋 Task Tracker</h1>

      <TaskForm fetchTasks={fetchTasks} />

      <hr />

     <TaskList
  tasks={tasks}
  deleteTask={deleteTask}
/>

    </div>
  );
}

export default App;
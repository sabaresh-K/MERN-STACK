import { useEffect, useState } from "react";
import API from "../components/api";

function Task() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [editId, setEditId] = useState(null);

  const getConfig = () => {
    const token = localStorage.getItem("token");
    return {
      headers: { Authorization: `Bearer ${token}` },
    };
  };

  const getTasks = async () => {
    try {
      const response = await API.get("/api/tasks/gettask", getConfig());
      if (response.data.success === true) {
        setTasks(response.data.data);
      }
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  const clearForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const taskdata = { title, description, dueDate };

    try {
      if (editId) {
        await API.put(`/api/tasks/updatetask/${editId}`, taskdata, getConfig());
      } else {
        await API.post("/api/tasks/addtask", taskdata, getConfig());
      }
      clearForm();
      getTasks();
    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.message || "Could not save the task");
    }
  };

  const handleEdit = (task) => {
    setEditId(task._id);
    setTitle(task.title);
    setDescription(task.description);
    setDueDate(task.dueDate?.slice(0, 10) || "");
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/api/tasks/deletetask/${id}`, getConfig());
      if (id === editId) {
        clearForm();
      }
      getTasks();
    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.message || "Could not delete the task");
    }
  };

  return (
    <div className="task-page">
      <h1>My Tasks</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <button type="submit">{editId ? "Update Task" : "Add Task"}</button>
        {editId && (
          <button type="button" onClick={clearForm}>
            Cancel
          </button>
        )}
      </form>

      {tasks.length === 0 && <div>No tasks yet</div>}

      {tasks.map((task, index) => (
        <div key={task._id}>
          <h3>
            {index + 1}. {task.title}
          </h3>
          <div>{task.description}</div>
          <div>Due date: {task.dueDate?.slice(0, 10) || "Not set"}</div>
          <button onClick={() => handleEdit(task)}>Edit</button>
          <button onClick={() => handleDelete(task._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Task;
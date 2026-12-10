import { useEffect, useState } from "react";
import API from "../components/api";

function Task() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const getConfig = () => {
    const token = localStorage.getItem("token");
    return { headers: { Authorization: `Bearer ${token}` } };
  };

  const showError = (error) => {
    console.log(error.response?.data || error.message);
    setErrorMessage(error.response?.data?.message || error.message);
  };

    const getTasks = async () => {
    try {
      const response = await API.get("/api/tasks/gettask", getConfig());
      setTasks(response.data.data);
      setErrorMessage("");
    } catch (error) {
      showError(error);
    } finally {
      setLoading(false);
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
      await getTasks();
    } catch (error) {
      showError(error);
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
      if (id === editId) clearForm();
      await getTasks();
    } catch (error) {
      showError(error);
    }
  };

  const inputStyle =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">My Tasks</h1>

        <form onSubmit={handleSubmit} className="mb-6 space-y-3 rounded-xl bg-white p-5 shadow">
          <input
            type="text"
            placeholder="Title"
            className={inputStyle}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Description"
            className={inputStyle}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <input
            type="date"
            className={inputStyle}
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
          <div className="flex gap-2">
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
              {editId ? "Update Task" : "Add Task"}
            </button>
            {editId && (
              <button type="button" onClick={clearForm} className="rounded-lg bg-gray-200 px-4 py-2 hover:bg-gray-300">
                Cancel
              </button>
            )}
          </div>
        </form>

        {errorMessage && (
          <div className="mb-4 rounded-lg bg-red-100 px-4 py-3 text-red-700">{errorMessage}</div>
        )}

        {loading && <div className="text-gray-500">Loading tasks...</div>}

        {!loading && !errorMessage && tasks.length === 0 && (
          <div className="text-gray-500">No tasks yet</div>
        )}

        <div className="space-y-3">
          {tasks.map((task) => (
            <div key={task._id} className="rounded-xl bg-white p-5 shadow">
              <div className="text-lg font-semibold text-gray-800">{task.title}</div>
              <div className="text-gray-600">{task.description}</div>
              <div className="mt-2 text-sm text-gray-500">
                Due date: {task.dueDate?.slice(0, 10) || "Not set"}
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={() => handleEdit(task)} className="rounded-lg bg-amber-500 px-3 py-1 text-white hover:bg-amber-600">
                  Edit
                </button>
                <button onClick={() => handleDelete(task._id)} className="rounded-lg bg-red-600 px-3 py-1 text-white hover:bg-red-700">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Task;
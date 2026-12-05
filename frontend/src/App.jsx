import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  // const[taskname,setTaskName] = useState("");
  // const[description,setDescription] = useState("");
  // const[taskstatus,setTaskStatus]= useState("pending")
  // we can use below
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    taskName: "",
    description: "",
    taskstatus: "pending",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState(null);

  const loadTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get("/api/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load tasks!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    // target is a property of the event object (e).
    // name and value are properties of the target
    const { name, value } = e.target;
    // const name = e.target.name;  // const value = e.target.value;  same as above
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    console.log("Form data:", form);
    try {
      let res;
      if (editingId) {
        // Editing an existing task
        res = await axios.put(`/api/tasks/${editingId}`, form);
        setMessage("Task updated successfully!");
      } else {
        // Adding a new task
        res = await axios.post("/api/tasks", form);
        setMessage("Task added successfully!");
      }
      console.log(res.data);
      await loadTasks();
      // Reset the form and leave edit mode
      setForm({
        taskName: "",
        description: "",
        taskstatus: "pending",
      });
      setEditingId(null);
    } catch (err) {
      console.error(err);
      setError("Failed to save task!");
    }
  };

  const handleDelete = async (_id) => {
    setMessage("");
    setError("");
    try {
      const res = await axios.delete(`/api/tasks/${_id}`);
      setMessage("Task deleted successfully!");
      console.log(res.data);

      await loadTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (task) => {
    setForm({
      taskName: task.taskName,
      description: task.description,
      taskstatus: task.taskstatus,
    });
    setEditingId(task._id);
  };

  return (
    <>
      <h1 className="title">TaskDo</h1>
      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}
      {/* Task List Table */}
      <div className="card">
        <h2>Task List</h2>

        <table border="1" cellPadding="10" cellSpacing="0">
          <thead>
            <tr>
              <th>Task Name</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4">Loading tasks...</td>
              </tr>
            ) : tasks.length === 0 ? (
              <tr>
                <td colSpan="4">No tasks available!</td>
              </tr>
            ) : (
              tasks.map((task) => (
                <tr key={task._id}>
                  <td>{task.taskName}</td>
                  <td>{task.description}</td>
                  <td>{task.taskstatus}</td>
                  <td>
                    <button onClick={() => handleEdit(task)}>Edit</button>

                    <button onClick={() => handleDelete(task._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="card">
        <div className="add-task-form">
          <h2 id="add-task-heading">Add Task</h2>
          <form onSubmit={handleSubmit} aria-labelledby="add-task-heading">
            <label htmlFor="taskName">Title:</label>
            <input
              type="text"
              id="taskName"
              name="taskName"
              value={form.taskName}
              onChange={handleChange}
              required
            />
            <br />
            <label htmlFor="description">Description:</label>
            <input
              type="text"
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              required
            />
            <br />
            <label htmlFor="status">Status:</label>
            <select
              id="status"
              name="taskstatus"
              value={form.taskstatus}
              onChange={handleChange}
            >
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
            <br />
            <button type="submit">Add Task</button>
          </form>
        </div>
      </div>
    </>
  );
}
export default App;

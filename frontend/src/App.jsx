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

  const [editingId, setEditingId] = useState(null);
  const loadTasks = async () => {
    try {
      const res = await axios.get("/api/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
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
    console.log("Form data:", form);
    try {
      let res;
      if (editingId) {
        // Editing an existing task
        res = await axios.put(`/api/tasks/${editingId}`, form);
      } else {
        // Adding a new task
        res = await axios.post("/api/tasks", form);
      }
      console.log(res.data);
      loadTasks();
      // Reset the form and leave edit mode
      setForm({
        taskName: "",
        description: "",
        taskstatus: "pending",
      });
      setEditingId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (_id) => {
    try {
      const res = await axios.delete(`/api/tasks/${_id}`);
      console.log(res.data);

      loadTasks();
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
            {tasks.map((tasks) => (
              // normally we use id but mongoose uses _id
              <tr key={tasks._id}>
                <td>{tasks.taskName}</td>
                <td>{tasks.description}</td>
                <td>{tasks.taskstatus}</td>
                <td>
                  <button onClick={() => handleEdit(tasks)}>Edit</button>

                  <button onClick={() => handleDelete(tasks._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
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

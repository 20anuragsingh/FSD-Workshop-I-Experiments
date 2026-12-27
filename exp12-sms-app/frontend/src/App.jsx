import { useEffect, useState } from "react";
import { getStudents, addStudent, deleteStudent } from "./services/studentService.js";

const emptyForm = { rollNo: "", name: "", age: "", branch: "" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadStudents() {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      await addStudent({
        rollNo: form.rollNo.trim(),
        name: form.name.trim(),
        age: Number(form.age),
        branch: form.branch.trim()
      });
      setForm(emptyForm);
      setMessage("Student added");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setMessage("");
    setError("");
    try {
      await deleteStudent(id);
      setMessage("Student deleted");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <h1>Student Management System</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          name="rollNo"
          placeholder="Roll No"
          value={form.rollNo}
          onChange={handleChange}
          required
        />
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="age"
          type="number"
          min="1"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
        />
        <input
          name="branch"
          placeholder="Branch"
          value={form.branch}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Student</button>
      </form>

      {message && <p className="msg success">{message}</p>}
      {error && <p className="msg error">{error}</p>}

      <h2>Students</h2>
      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <ul className="list">
          {students.map((s) => (
            <li key={s._id} className="item">
              <span>
                {s.rollNo} — {s.name} — {s.age} — {s.branch}
              </span>
              <button className="delete-btn" onClick={() => handleDelete(s._id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

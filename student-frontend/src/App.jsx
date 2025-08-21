import { useState, useEffect } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: "", rollNo: "", department: "", marks: "" });

  // Fetch Students
  useEffect(() => {
    API.get("/students")
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, [refresh]);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add Student
  const handleAdd = async (e) => {
    e.preventDefault();
    await API.post("/students", {
      ...form,
      rollNo: Number(form.rollNo),
      marks: Number(form.marks)
    });
    setForm({ name: "", rollNo: "", department: "", marks: "" });
    setRefresh(!refresh);
  };

  // Delete Student
  const handleDelete = async (id) => {
    await API.delete(`/students/${id}`);
    setStudents(students.filter(s => s._id !== id));
  };

  // Start Edit
  const startEdit = (student) => {
    setEditId(student._id);
    setForm({
      name: student.name,
      rollNo: student.rollNo,
      department: student.department,
      marks: student.marks
    });
  };

  // Update Student
  const handleUpdate = async (e) => {
    e.preventDefault();
    await API.put(`/students/${editId}`, {
      ...form,
      rollNo: Number(form.rollNo),
      marks: Number(form.marks)
    });
    setEditId(null);
    setForm({ name: "", rollNo: "", department: "", marks: "" });
    setRefresh(!refresh);
  };

  return (
    <div className="app-container">
      <h1 className="title">🎓 Student Management System</h1>

      <form onSubmit={editId ? handleUpdate : handleAdd} className="form-container">
        <h2>{editId ? "✏️ Update Student" : "➕ Add Student"}</h2>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="rollNo" placeholder="Roll No" type="number" value={form.rollNo} onChange={handleChange} required />
        <input name="department" placeholder="Department" value={form.department} onChange={handleChange} required />
        <input name="marks" placeholder="Marks" type="number" value={form.marks} onChange={handleChange} required />
        <button type="submit" className={editId ? "update-btn" : "add-btn"}>
          {editId ? "Update" : "Add"}
        </button>
        {editId && (
          <button type="button" className="cancel-btn" onClick={() => { setEditId(null); setForm({ name: "", rollNo: "", department: "", marks: "" }); }}>
            Cancel
          </button>
        )}
      </form>

      <div className="list-container">
        <h2>📋 Student List</h2>
        {students.length === 0 ? <p>No students found.</p> : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll No</th>
                <th>Department</th>
                <th>Marks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s._id} className="fade-in">
                  <td>{s.name}</td>
                  <td>{s.rollNo}</td>
                  <td>{s.department}</td>
                  <td>{s.marks}</td>
                  <td>
                    <button className="update-btn" onClick={() => startEdit(s)}>✏️ Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete(s._id)}>❌ Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;

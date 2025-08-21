import { useState } from "react";
import API from "./api";

function AddStudent({ onAdd }) {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [department, setDepartment] = useState("");
  const [marks, setMarks] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newStudent = { name, rollNo: Number(rollNo), department, marks: Number(marks) };
    const res = await API.post("/students", newStudent);
    onAdd(); // trigger refresh
    setName(""); setRollNo(""); setDepartment(""); setMarks("");
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>➕ Add Student</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Roll No" type="number" value={rollNo} onChange={e => setRollNo(e.target.value)} required />
      <input placeholder="Department" value={department} onChange={e => setDepartment(e.target.value)} required />
      <input placeholder="Marks" type="number" value={marks} onChange={e => setMarks(e.target.value)} required />
      <button type="submit" className="add-btn">Add</button>
    </form>
  );
}

export default AddStudent;

import { useEffect, useState } from "react";
import API from "./api";

function StudentList({ refresh }) {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    API.get("/students")
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, [refresh]); // refresh triggers re-fetch

  const deleteStudent = async (id) => {
    await API.delete(`/students/${id}`);
    setStudents(students.filter(s => s._id !== id));
  };

  return (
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
                  <button className="delete-btn" onClick={() => deleteStudent(s._id)}>❌ Delete</button>
                  {/* Future: Update button can open form */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;

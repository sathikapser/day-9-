const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB (local database: studentDB)
mongoose.connect("mongodb://127.0.0.1:27017/studentDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// ✅ Student Schema
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNo: { type: Number, required: true, unique: true },
  department: { type: String, required: true },
  marks: { type: Number, required: true }
}, { timestamps: true });

// ✅ Student Model
const Student = mongoose.model("Student", studentSchema);

// ================== ROUTES ==================

// 📌 Get all students
app.get("/api/students", async (req, res) => {
  try {
    const list = await Student.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

// 📌 Add new student
app.post("/api/students", async (req, res) => {
  try {
    const s = await Student.create(req.body);
    res.status(201).json(s);
  } catch (err) {
    res.status(400).json({ error: "Failed to add student" });
  }
});

// 📌 Update student by ID
app.put("/api/students/:id", async (req, res) => {
  try {
    const s = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(s);
  } catch (err) {
    res.status(400).json({ error: "Failed to update student" });
  }
});

// 📌 Delete student by ID
app.delete("/api/students/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    res.status(400).json({ error: "Failed to delete student" });
  }
});

// ============================================

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));

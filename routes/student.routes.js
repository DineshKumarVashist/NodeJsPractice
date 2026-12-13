import express from 'express';
const router = express.Router()
import Student from '../models/student.model.js';

// Get All Students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.json({ students })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Get a single Student
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
    if (!student) return res.status(404).json({ message: 'Student not found' })
    res.json(student)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Add new Student
router.post('/', async (req, res) => {
  try {
    const newStudent = await Student.create(req.body)
    res.status(201).json(newStudent)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// Update a student
router.put('/:id', async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body,
      { new: true }
    )
    res.json(updatedStudent)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// Delete a student
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id)
    if (!student) return res.status(404).json({ message: 'Student not found' })

    res.json({ message: 'Student Deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router;

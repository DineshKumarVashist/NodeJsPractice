import express from 'express';
const router = express.Router()
import Student from '../models/student.model.js';
import multer from 'multer';
import path from "path";
import fs from "fs";


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads")
  },
  filename: (req, file, cb) => {
    const newFileName = Date.now() + path.extname(file.originalname);
    cb(null, newFileName);
  }
})

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image')) {
    cb(null, true);
  }
  else {
    cb(new Error("Only images are allowed"), false);
  }
}

const multerUpload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limit: {
    fileSize: 1024 * 1024 * 3
  }
})

// Get All Students
router.get('/', async (req, res) => {
  try {
    const search = req.query.search || '';
    const page = parseInt(req.query.page) || 1;
    const limit =  parseInt(req.query.limit) || 2;
    const skip = (page -1) * limit;
    const query = {
      $or:[
        {first_name:{$regex:search, $options:'i'}},
        {last_name:{$regex:search, $options:'i'}}
      ]
    }

    const total = await Student.countDocuments(query);

    const students = await Student.find(query).skip(skip).limit(limit);
    res.json({ 
      total,
      page,
      limit,
      totalPage : Math.ceil(total/limit),
      students
    })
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
router.post('/',multerUpload.single('profile_pic'), async (req, res) => {
  try {
    //const newStudent = await Student.create(req.body)
     const student = new Student(req.body);
     if(req.file){
      student.profile_pic = req.file.filename;
     }
   const newStudent=  await student.save()
    res.status(201).json(newStudent)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// Update a student
router.put('/:id',multerUpload.single("profile_pic"), async (req, res) => {
  try {
    const existingStudent = await Student.findById(req.params.id);
     if (!existingStudent) return res.status(404).json({ message: 'Student not found' })
    if(req.file){
      if(existingStudent.profile_pic){
        const oldfilePath = path.join("./uploads",existingStudent.profile_pic);
        fs.unlink(oldfilePath,(err)=>{
           console.log("Falied to delete: ",err)
        })
      }
      req.body.profile_pic = req.file.filename;
    }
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

      if(student.profile_pic){
        const filePath = path.join('./uploads',student.profile_pic);
        fs.unlink(filePath,(err)=>{
          console.log("Falied to delete: ",err)
        });
      }
    res.json({ message: 'Student Deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router;

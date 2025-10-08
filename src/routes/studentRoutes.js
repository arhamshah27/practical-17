const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// Get all students
router.get('/', studentController.getAllStudents);

// Get add student form
router.get('/add', studentController.getAddStudent);

// Add new student
router.post('/', studentController.addStudent);

// Get edit student form
router.get('/edit/:id', studentController.getEditStudent);

// Update student
router.post('/edit/:id', studentController.updateStudent);

// Delete student
router.get('/delete/:id', studentController.deleteStudent);

module.exports = router;
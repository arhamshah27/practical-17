const Student = require('../models/Student');

// Get all students
exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.render('students/index', { students });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get add student form
exports.getAddStudent = (req, res) => {
    res.render('students/add');
};

// Add new student
exports.addStudent = async (req, res) => {
    const student = new Student({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        grade: req.body.grade,
        subjects: req.body.subjects.split(',').map(subject => subject.trim())
    });

    try {
        await student.save();
        res.redirect('/students');
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get edit student form
exports.getEditStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        res.render('students/edit', { student });
    } catch (error) {
        res.status(404).json({ message: 'Student not found' });
    }
};

// Update student
exports.updateStudent = async (req, res) => {
    try {
        await Student.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
            grade: req.body.grade,
            subjects: req.body.subjects.split(',').map(subject => subject.trim())
        });
        res.redirect('/students');
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete student
exports.deleteStudent = async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect('/students');
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
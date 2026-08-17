const studentModel = require("../models/studentModel");

// GET all students
const getStudents = (req, res) => {
    const students = studentModel.getStudents();

    res.json(students);
};

// GET student by ID
const getStudentById = (req, res) => {
    const students = studentModel.getStudents();

    const student = students.find(
        student => student.id == req.params.id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
};

// ADD student
const addStudent = (req, res) => {
    const students = studentModel.getStudents();

    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        rollNo: req.body.rollNo,
        class: req.body.class
    };

    students.push(newStudent);

    studentModel.saveStudents(students);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
};

// UPDATE student
const updateStudent = (req, res) => {
    const students = studentModel.getStudents();

    const index = students.findIndex(
        student => student.id == req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students[index] = {
        id: students[index].id,
        name: req.body.name,
        rollNo: req.body.rollNo,
        class: req.body.class
    };

    studentModel.saveStudents(students);

    res.json({
        message: "Student updated successfully",
        student: students[index]
    });
};

// DELETE student
const deleteStudent = (req, res) => {
    const students = studentModel.getStudents();

    const index = students.findIndex(
        student => student.id == req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(index, 1);

    studentModel.saveStudents(students);

    res.json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
};

module.exports = {
    getStudents,
    getStudentById,
    addStudent,
    updateStudent,
    deleteStudent
};
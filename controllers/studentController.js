const Student = require("../models/studentModel");


// GET all students
const getStudents = async (req, res) => {

    try {

        const students = await Student.getAllStudents();

        res.json(students);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to get students"
        });
    }
};


// GET student by ID
const getStudent = async (req, res) => {

    try {

        const student =
            await Student.getStudentById(req.params.id);

        if (!student) {

            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(student);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to get student"
        });
    }
};


// POST student
const addStudent = async (req, res) => {

    try {

        const { name, rollNo, class: studentClass } = req.body;

        const student =
            await Student.createStudent(
                name,
                rollNo,
                studentClass
            );

        res.status(201).json({
            message: "Student added successfully",
            student
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to add student"
        });
    }
};


// PUT student
const updateStudent = async (req, res) => {

    try {

        const { name, rollNo, class: studentClass } = req.body;

        const student =
            await Student.updateStudent(
                req.params.id,
                name,
                rollNo,
                studentClass
            );

        if (!student) {

            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to update student"
        });
    }
};


// DELETE student
const deleteStudent = async (req, res) => {

    try {

        const student =
            await Student.deleteStudent(req.params.id);

        if (!student) {

            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to delete student"
        });
    }
};


module.exports = {
    getStudents,
    getStudent,
    addStudent,
    updateStudent,
    deleteStudent
};
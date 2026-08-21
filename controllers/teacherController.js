const Teacher = require("../models/teacherModel");


// GET all teachers
const getTeachers = async (req, res) => {

    try {

        const teachers = await Teacher.getAllTeachers();

        res.json(teachers);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to get teachers"
        });
    }
};


// GET teacher by ID
const getTeacher = async (req, res) => {

    try {

        const teacher =
            await Teacher.getTeacherById(req.params.id);

        if (!teacher) {

            return res.status(404).json({
                message: "Teacher not found"
            });
        }

        res.json(teacher);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to get teacher"
        });
    }
};


// POST teacher
const addTeacher = async (req, res) => {

    try {

        const { name, cnic, subject } = req.body;

        const teacher =
            await Teacher.createTeacher(
                name,
                cnic,
                subject
            );

        res.status(201).json({
            message: "Teacher added successfully",
            teacher
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to add teacher"
        });
    }
};


// PUT teacher
const updateTeacher = async (req, res) => {

    try {

        const { name, cnic, subject } = req.body;

        const teacher =
            await Teacher.updateTeacher(
                req.params.id,
                name,
                cnic,
                subject
            );

        if (!teacher) {

            return res.status(404).json({
                message: "Teacher not found"
            });
        }

        res.json({
            message: "Teacher updated successfully",
            teacher
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to update teacher"
        });
    }
};


// DELETE teacher
const deleteTeacher = async (req, res) => {

    try {

        const teacher =
            await Teacher.deleteTeacher(req.params.id);

        if (!teacher) {

            return res.status(404).json({
                message: "Teacher not found"
            });
        }

        res.json({
            message: "Teacher deleted successfully"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to delete teacher"
        });
    }
};


module.exports = {
    getTeachers,
    getTeacher,
    addTeacher,
    updateTeacher,
    deleteTeacher
};
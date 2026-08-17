const teacherModel = require("../models/teacherModel");

// GET all teachers
const getTeachers = (req, res) => {
    const teachers = teacherModel.getTeachers();

    res.json(teachers);
};

// GET teacher by ID
const getTeacherById = (req, res) => {
    const teachers = teacherModel.getTeachers();

    const teacher = teachers.find(
        teacher => teacher.id == req.params.id
    );

    if (!teacher) {
        return res.status(404).json({
            message: "Teacher not found"
        });
    }

    res.json(teacher);
};

// ADD teacher
const addTeacher = (req, res) => {
    const teachers = teacherModel.getTeachers();

    const newTeacher = {
        id: teachers.length + 1,
        name: req.body.name,
        cnic: req.body.cnic,
        subject: req.body.subject
    };

    teachers.push(newTeacher);

    teacherModel.saveTeachers(teachers);

    res.status(201).json({
        message: "Teacher added successfully",
        teacher: newTeacher
    });
};

// UPDATE teacher
const updateTeacher = (req, res) => {
    const teachers = teacherModel.getTeachers();

    const index = teachers.findIndex(
        teacher => teacher.id == req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Teacher not found"
        });
    }

    teachers[index] = {
        id: teachers[index].id,
        name: req.body.name,
        cnic: req.body.cnic,
        subject: req.body.subject
    };

    teacherModel.saveTeachers(teachers);

    res.json({
        message: "Teacher updated successfully",
        teacher: teachers[index]
    });
};

// DELETE teacher
const deleteTeacher = (req, res) => {
    const teachers = teacherModel.getTeachers();

    const index = teachers.findIndex(
        teacher => teacher.id == req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Teacher not found"
        });
    }

    const deletedTeacher = teachers.splice(index, 1);

    teacherModel.saveTeachers(teachers);

    res.json({
        message: "Teacher deleted successfully",
        teacher: deletedTeacher[0]
    });
};

module.exports = {
    getTeachers,
    getTeacherById,
    addTeacher,
    updateTeacher,
    deleteTeacher
};
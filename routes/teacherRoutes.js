const express = require("express");

const router = express.Router();

const teacherController =
    require("../controllers/teacherController");


// GET all teachers
router.get("/", teacherController.getTeachers);


// GET teacher by ID
router.get("/:id", teacherController.getTeacher);


// POST teacher
router.post("/", teacherController.addTeacher);


// PUT teacher
router.put("/:id", teacherController.updateTeacher);


// DELETE teacher
router.delete("/:id", teacherController.deleteTeacher);


module.exports = router;
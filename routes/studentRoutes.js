const express = require("express");

const router = express.Router();

const studentController =
    require("../controllers/studentController");


// GET all students
router.get("/", studentController.getStudents);


// GET student by ID
router.get("/:id", studentController.getStudent);


// POST student
router.post("/", studentController.addStudent);


// PUT student
router.put("/:id", studentController.updateStudent);


// DELETE student
router.delete("/:id", studentController.deleteStudent);


module.exports = router;
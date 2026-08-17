const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/school.json");

// Get all students
const getStudents = () => {
    const data = fs.readFileSync(filePath, "utf-8");
    const school = JSON.parse(data);

    return school.students;
};

// Save students
const saveStudents = (students) => {
    const data = fs.readFileSync(filePath, "utf-8");
    const school = JSON.parse(data);

    school.students = students;

    fs.writeFileSync(filePath, JSON.stringify(school, null, 2));
};

module.exports = {
    getStudents,
    saveStudents
};
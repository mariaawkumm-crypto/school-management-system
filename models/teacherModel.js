const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/school.json");

// Get all teachers
const getTeachers = () => {
    const data = fs.readFileSync(filePath, "utf-8");
    const school = JSON.parse(data);

    return school.teachers;
};

// Save teachers
const saveTeachers = (teachers) => {
    const data = fs.readFileSync(filePath, "utf-8");
    const school = JSON.parse(data);

    school.teachers = teachers;

    fs.writeFileSync(filePath, JSON.stringify(school, null, 2));
};

module.exports = {
    getTeachers,
    saveTeachers
};
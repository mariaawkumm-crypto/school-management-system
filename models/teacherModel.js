const pool = require("../config/db");


// Get all teachers
const getAllTeachers = async () => {

    const result = await pool.query(
        "SELECT * FROM teachers ORDER BY id ASC"
    );

    return result.rows;
};


// Get teacher by ID
const getTeacherById = async (id) => {

    const result = await pool.query(
        "SELECT * FROM teachers WHERE id = $1",
        [id]
    );

    return result.rows[0];
};


// Add teacher
const createTeacher = async (name, cnic, subject) => {

    const result = await pool.query(
        `INSERT INTO teachers (name, cnic, subject)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [name, cnic, subject]
    );

    return result.rows[0];
};


// Update teacher
const updateTeacher = async (id, name, cnic, subject) => {

    const result = await pool.query(
        `UPDATE teachers
         SET name = $1,
             cnic = $2,
             subject = $3
         WHERE id = $4
         RETURNING *`,
        [name, cnic, subject, id]
    );

    return result.rows[0];
};


// Delete teacher
const deleteTeacher = async (id) => {

    const result = await pool.query(
        "DELETE FROM teachers WHERE id = $1 RETURNING *",
        [id]
    );

    return result.rows[0];
};


module.exports = {
    getAllTeachers,
    getTeacherById,
    createTeacher,
    updateTeacher,
    deleteTeacher
};
const pool = require("../config/db");


// Get all students
const getAllStudents = async () => {

    const result = await pool.query(`
        SELECT
            id,
            name,
            roll_no AS "rollNo",
            class
        FROM students
        ORDER BY id ASC
    `);

    return result.rows;
};


// Get student by ID
const getStudentById = async (id) => {

    const result = await pool.query(`
        SELECT
            id,
            name,
            roll_no AS "rollNo",
            class
        FROM students
        WHERE id = $1
    `, [id]);

    return result.rows[0];
};


// Add student
const createStudent = async (name, rollNo, studentClass) => {

    const result = await pool.query(`
        INSERT INTO students
            (name, roll_no, class)
        VALUES
            ($1, $2, $3)
        RETURNING
            id,
            name,
            roll_no AS "rollNo",
            class
    `, [name, rollNo, studentClass]);

    return result.rows[0];
};


// Update student
const updateStudent = async (id, name, rollNo, studentClass) => {

    const result = await pool.query(`
        UPDATE students
        SET
            name = $1,
            roll_no = $2,
            class = $3
        WHERE id = $4
        RETURNING
            id,
            name,
            roll_no AS "rollNo",
            class
    `, [name, rollNo, studentClass, id]);

    return result.rows[0];
};


// Delete student
const deleteStudent = async (id) => {

    const result = await pool.query(
        `DELETE FROM students
         WHERE id = $1
         RETURNING *`,
        [id]
    );

    return result.rows[0];
};


module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};
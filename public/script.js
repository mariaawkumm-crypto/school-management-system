// ===============================
// SECTION SWITCHING
// ===============================

function showSection(sectionId) {

    const sections = document.querySelectorAll(".page-section");

    sections.forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(sectionId).classList.remove("hidden");

    // Load data when section opens
    if (sectionId === "students") {
        loadStudents();
    }

    if (sectionId === "teachers") {
        loadTeachers();
    }

    if (sectionId === "dashboard") {
        loadDashboard();
    }
}


// ===============================
// DASHBOARD
// ===============================

async function loadDashboard() {

    try {

        const studentResponse = await fetch("/api/students");
        const students = await studentResponse.json();

        const teacherResponse = await fetch("/api/teachers");
        const teachers = await teacherResponse.json();

        document.getElementById("studentCount").textContent =
            students.length;

        document.getElementById("teacherCount").textContent =
            teachers.length;

    } catch (error) {

        console.log("Dashboard Error:", error);

    }
}


// ===============================
// STUDENTS - GET ALL
// ===============================

async function loadStudents() {

    try {

        const response = await fetch("/api/students");

        const students = await response.json();

        const tableBody =
            document.getElementById("studentsTableBody");

        tableBody.innerHTML = "";

        if (students.length === 0) {

            tableBody.innerHTML = `
                <tr>
                    <td colspan="5" class="empty-message">
                        No students found.
                    </td>
                </tr>
            `;

            return;
        }

        students.forEach(student => {

            tableBody.innerHTML += `
                <tr>

                    <td>${student.id}</td>

                    <td>${student.name}</td>

                    <td>${student.rollNo}</td>

                    <td>${student.class}</td>

                    <td>

                        <button
                            class="edit-btn"
                            onclick="editStudent(${student.id})">
                            Edit
                        </button>

                        <button
                            class="delete-btn"
                            onclick="deleteStudent(${student.id})">
                            Delete
                        </button>

                    </td>

                </tr>
            `;

        });

    } catch (error) {

        console.log("Student Error:", error);

    }
}


// ===============================
// STUDENT - ADD
// ===============================

document
    .getElementById("studentForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();

        const name =
            document.getElementById("studentName").value;

        const rollNo =
            document.getElementById("studentRollNo").value;

        const studentClass =
            document.getElementById("studentClass").value;


        try {

            const response = await fetch("/api/students", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    name: name,
                    rollNo: rollNo,
                    class: studentClass

                })

            });


            const data = await response.json();

            console.log(data);

            alert("Student added successfully!");

            // Clear form
            document.getElementById("studentForm").reset();

            // Refresh table
            loadStudents();

            // Refresh dashboard count
            loadDashboard();

        } catch (error) {

            console.log("Add Student Error:", error);

        }

    });


// ===============================
// STUDENT - EDIT
// ===============================

async function editStudent(id) {

    try {

        // Get student
        const response =
            await fetch(`/api/students/${id}`);

        const student = await response.json();


        // Ask new values
        const name =
            prompt("Enter student name:", student.name);

        if (name === null) return;


        const rollNo =
            prompt("Enter roll number:", student.rollNo);

        if (rollNo === null) return;


        const studentClass =
            prompt("Enter class:", student.class);

        if (studentClass === null) return;


        // Update student
        const updateResponse =
            await fetch(`/api/students/${id}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    name: name,
                    rollNo: rollNo,
                    class: studentClass

                })

            });


        const data = await updateResponse.json();

        console.log(data);

        alert("Student updated successfully!");

        loadStudents();

    } catch (error) {

        console.log("Edit Student Error:", error);

    }

}


// ===============================
// STUDENT - DELETE
// ===============================

async function deleteStudent(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this student?");


    if (!confirmDelete) {
        return;
    }


    try {

        const response =
            await fetch(`/api/students/${id}`, {

                method: "DELETE"

            });


        const data = await response.json();

        console.log(data);

        alert("Student deleted successfully!");

        loadStudents();

        loadDashboard();

    } catch (error) {

        console.log("Delete Student Error:", error);

    }

}


// ===============================
// TEACHERS - GET ALL
// ===============================

async function loadTeachers() {

    try {

        const response =
            await fetch("/api/teachers");

        const teachers = await response.json();

        const tableBody =
            document.getElementById("teachersTableBody");

        tableBody.innerHTML = "";


        if (teachers.length === 0) {

            tableBody.innerHTML = `
                <tr>
                    <td colspan="5" class="empty-message">
                        No teachers found.
                    </td>
                </tr>
            `;

            return;
        }


        teachers.forEach(teacher => {

            tableBody.innerHTML += `
                <tr>

                    <td>${teacher.id}</td>

                    <td>${teacher.name}</td>

                    <td>${teacher.cnic}</td>

                    <td>${teacher.subject}</td>

                    <td>

                        <button
                            class="edit-btn"
                            onclick="editTeacher(${teacher.id})">
                            Edit
                        </button>

                        <button
                            class="delete-btn"
                            onclick="deleteTeacher(${teacher.id})">
                            Delete
                        </button>

                    </td>

                </tr>
            `;

        });


    } catch (error) {

        console.log("Teacher Error:", error);

    }

}


// ===============================
// TEACHER - ADD
// ===============================

document
    .getElementById("teacherForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();


        const name =
            document.getElementById("teacherName").value;

        const cnic =
            document.getElementById("teacherCnic").value;

        const subject =
            document.getElementById("teacherSubject").value;


        try {

            const response =
                await fetch("/api/teachers", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        name: name,
                        cnic: cnic,
                        subject: subject

                    })

                });


            const data = await response.json();

            console.log(data);

            alert("Teacher added successfully!");


            // Clear form
            document.getElementById("teacherForm").reset();


            // Refresh table
            loadTeachers();


            // Refresh dashboard
            loadDashboard();


        } catch (error) {

            console.log("Add Teacher Error:", error);

        }

    });


// ===============================
// TEACHER - EDIT
// ===============================

async function editTeacher(id) {

    try {

        // Get teacher
        const response =
            await fetch(`/api/teachers/${id}`);

        const teacher = await response.json();


        // Ask new values
        const name =
            prompt("Enter teacher name:", teacher.name);

        if (name === null) return;


        const cnic =
            prompt("Enter CNIC:", teacher.cnic);

        if (cnic === null) return;


        const subject =
            prompt("Enter subject:", teacher.subject);

        if (subject === null) return;


        // Update teacher
        const updateResponse =
            await fetch(`/api/teachers/${id}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    name: name,
                    cnic: cnic,
                    subject: subject

                })

            });


        const data = await updateResponse.json();

        console.log(data);

        alert("Teacher updated successfully!");

        loadTeachers();


    } catch (error) {

        console.log("Edit Teacher Error:", error);

    }

}


// ===============================
// TEACHER - DELETE
// ===============================

async function deleteTeacher(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this teacher?");


    if (!confirmDelete) {
        return;
    }


    try {

        const response =
            await fetch(`/api/teachers/${id}`, {

                method: "DELETE"

            });


        const data = await response.json();

        console.log(data);

        alert("Teacher deleted successfully!");


        loadTeachers();

        loadDashboard();


    } catch (error) {

        console.log("Delete Teacher Error:", error);

    }

}


// ===============================
// INITIAL LOAD
// ===============================

loadDashboard();
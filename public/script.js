// ===============================
// GLOBAL VARIABLES
// ===============================

let studentsData = [];
let teachersData = [];
let deleteFunction = null;


// ===============================
// NOTIFICATION
// ===============================

function showNotification(message, type = "success") {

    const notification = document.getElementById("notification");

    notification.textContent = message;
    notification.className = `notification ${type} show`;

    setTimeout(() => {
        notification.classList.remove("show");
    }, 3000);
}


// ===============================
// DELETE CONFIRMATION MODAL
// ===============================

function showDeleteModal(callback, message) {

    const modal = document.getElementById("confirmModal");
    const confirmMessage = document.getElementById("confirmMessage");

    confirmMessage.textContent = message;

    deleteFunction = callback;

    modal.classList.add("show");
}


function closeDeleteModal() {

    const modal = document.getElementById("confirmModal");

    modal.classList.remove("show");

    deleteFunction = null;
}


document.getElementById("confirmDelete").addEventListener("click", async function () {

    if (deleteFunction) {

        const action = deleteFunction;

        deleteFunction = null;

        document.getElementById("confirmModal").classList.remove("show");

        await action();
    }

});


document.getElementById("cancelDelete").addEventListener("click", function () {

    closeDeleteModal();

});


// ===============================
// EDIT MODAL
// ===============================

function openEditModal(type, id) {

    const modal = document.getElementById("editModal");

    const title = document.getElementById("editModalTitle");

    const editId = document.getElementById("editId");

    const editType = document.getElementById("editType");

    const editFields = document.getElementById("editFields");


    editId.value = id;

    editType.value = type;


    // ===========================
    // EDIT STUDENT
    // ===========================

    if (type === "student") {

        const student = studentsData.find(s => s.id == id);

        if (!student) {

            showNotification("Student not found.", "error");

            return;
        }


        title.textContent = "Edit Student";


        editFields.innerHTML = `

            <div class="edit-field">

                <label>Student Name</label>

                <input
                    type="text"
                    id="editName"
                    value="${student.name}"
                    required
                >

            </div>


            <div class="edit-field">

                <label>Roll No</label>

                <input
                    type="text"
                    id="editRollNo"
                    value="${student.rollNo}"
                    required
                >

            </div>


            <div class="edit-field">

                <label>Class</label>

                <input
                    type="text"
                    id="editClass"
                    value="${student.class}"
                    required
                >

            </div>

        `;
    }


    // ===========================
    // EDIT TEACHER
    // ===========================

    if (type === "teacher") {

        const teacher = teachersData.find(t => t.id == id);

        if (!teacher) {

            showNotification("Teacher not found.", "error");

            return;
        }


        title.textContent = "Edit Teacher";


        editFields.innerHTML = `

            <div class="edit-field">

                <label>Teacher Name</label>

                <input
                    type="text"
                    id="editName"
                    value="${teacher.name}"
                    required
                >

            </div>


            <div class="edit-field">

                <label>CNIC</label>

                <input
                    type="text"
                    id="editCnic"
                    value="${teacher.cnic}"
                    required
                >

            </div>


            <div class="edit-field">

                <label>Subject</label>

                <input
                    type="text"
                    id="editSubject"
                    value="${teacher.subject}"
                    required
                >

            </div>

        `;
    }


    modal.classList.add("show");
}


// ===============================
// CLOSE EDIT MODAL
// ===============================

function closeEditModal() {

    document.getElementById("editModal").classList.remove("show");

}


document.getElementById("cancelEdit").addEventListener("click", function () {

    closeEditModal();

});


// ===============================
// SAVE EDIT
// ===============================

document.getElementById("editForm").addEventListener("submit", async function (event) {

    event.preventDefault();


    const id = document.getElementById("editId").value;

    const type = document.getElementById("editType").value;


    // ===========================
    // UPDATE STUDENT
    // ===========================

    if (type === "student") {

        const name = document.getElementById("editName").value.trim();

        const rollNo = document.getElementById("editRollNo").value.trim();

        const studentClass = document.getElementById("editClass").value.trim();


        if (!name || !rollNo || !studentClass) {

            showNotification("Please fill all fields.", "error");

            return;
        }


        try {

            const response = await fetch(`/api/students/${id}`, {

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


            if (!response.ok) {

                throw new Error("Update failed");

            }


            closeEditModal();

            showNotification("Student updated successfully!", "success");

            loadStudents();

            loadDashboard();

        }

        catch (error) {

            console.error(error);

            showNotification("Unable to update student.", "error");

        }

    }


    // ===========================
    // UPDATE TEACHER
    // ===========================

    if (type === "teacher") {

        const name = document.getElementById("editName").value.trim();

        const cnic = document.getElementById("editCnic").value.trim();

        const subject = document.getElementById("editSubject").value.trim();


        if (!name || !cnic || !subject) {

            showNotification("Please fill all fields.", "error");

            return;
        }


        try {

            const response = await fetch(`/api/teachers/${id}`, {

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


            if (!response.ok) {

                throw new Error("Update failed");

            }


            closeEditModal();

            showNotification("Teacher updated successfully!", "success");

            loadTeachers();

            loadDashboard();

        }

        catch (error) {

            console.error(error);

            showNotification("Unable to update teacher.", "error");

        }

    }

});


// ===============================
// SECTION NAVIGATION
// ===============================

function showSection(sectionId) {

    const sections = document.querySelectorAll("main > section");


    sections.forEach(section => {

        section.classList.add("hidden");

    });


    const selectedSection = document.getElementById(sectionId);


    if (selectedSection) {

        selectedSection.classList.remove("hidden");

    }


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

        const studentsResponse = await fetch("/api/students");

        const students = await studentsResponse.json();


        const teachersResponse = await fetch("/api/teachers");

        const teachers = await teachersResponse.json();


        document.getElementById("studentCount").textContent =
            students.length;


        document.getElementById("teacherCount").textContent =
            teachers.length;

    }

    catch (error) {

        console.error("Dashboard error:", error);

    }

}


// ===============================
// LOAD STUDENTS
// ===============================

async function loadStudents() {

    try {

        const response = await fetch("/api/students");

        if (!response.ok) {

            throw new Error("Failed to load students");

        }


        const students = await response.json();


        studentsData = students;


        const tableBody =
            document.getElementById("studentsTableBody");


        tableBody.innerHTML = "";


        students.forEach(student => {

            tableBody.innerHTML += `

                <tr>

                    <td>${student.id}</td>

                    <td>${student.name}</td>

                    <td>${student.rollNo}</td>

                    <td>${student.class}</td>

                    <td>

                        <button
                            class="action-btn edit-btn"
                            onclick="editStudent(${student.id})"
                        >
                            ✏️ Edit
                        </button>


                        <button
                            class="action-btn delete-btn"
                            onclick="deleteStudent(${student.id})"
                        >
                            🗑️ Delete
                        </button>

                    </td>

                </tr>

            `;

        });

    }

    catch (error) {

        console.error("Error loading students:", error);

        showNotification(
            "Unable to load students.",
            "error"
        );

    }

}


// ===============================
// ADD STUDENT
// ===============================

document.getElementById("studentForm").addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        const name =
            document.getElementById("studentName").value.trim();


        const rollNo =
            document.getElementById("studentRollNo").value.trim();


        const studentClass =
            document.getElementById("studentClass").value.trim();


        if (!name || !rollNo || !studentClass) {

            showNotification(
                "Please fill all student fields.",
                "error"
            );

            return;
        }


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


            if (!response.ok) {

                throw new Error("Failed to add student");

            }


            document
                .getElementById("studentForm")
                .reset();


            showNotification(
                "Student added successfully!",
                "success"
            );


            loadStudents();

            loadDashboard();

        }

        catch (error) {

            console.error(error);

            showNotification(
                "Unable to add student.",
                "error"
            );

        }

    }
);


// ===============================
// EDIT STUDENT
// ===============================

function editStudent(id) {

    openEditModal("student", id);

}


// ===============================
// DELETE STUDENT
// ===============================

function deleteStudent(id) {

    showDeleteModal(

        async function () {

            try {

                const response = await fetch(
                    `/api/students/${id}`,
                    {
                        method: "DELETE"
                    }
                );


                if (!response.ok) {

                    throw new Error("Delete failed");

                }


                showNotification(
                    "Student deleted successfully!",
                    "success"
                );


                loadStudents();

                loadDashboard();

            }

            catch (error) {

                console.error(error);

                showNotification(
                    "Unable to delete student.",
                    "error"
                );

            }

        },

        "Do you really want to delete this student?"

    );

}


// ===============================
// LOAD TEACHERS
// ===============================

async function loadTeachers() {

    try {

        const response = await fetch("/api/teachers");


        if (!response.ok) {

            throw new Error("Failed to load teachers");

        }


        const teachers = await response.json();


        teachersData = teachers;


        const tableBody =
            document.getElementById("teachersTableBody");


        tableBody.innerHTML = "";


        teachers.forEach(teacher => {

            tableBody.innerHTML += `

                <tr>

                    <td>${teacher.id}</td>

                    <td>${teacher.name}</td>

                    <td>${teacher.cnic}</td>

                    <td>${teacher.subject}</td>

                    <td>

                        <button
                            class="action-btn edit-btn"
                            onclick="editTeacher(${teacher.id})"
                        >
                            ✏️ Edit
                        </button>


                        <button
                            class="action-btn delete-btn"
                            onclick="deleteTeacher(${teacher.id})"
                        >
                            🗑️ Delete
                        </button>

                    </td>

                </tr>

            `;

        });

    }

    catch (error) {

        console.error("Error loading teachers:", error);

        showNotification(
            "Unable to load teachers.",
            "error"
        );

    }

}


// ===============================
// ADD TEACHER
// ===============================

document.getElementById("teacherForm").addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        const name =
            document.getElementById("teacherName").value.trim();


        const cnic =
            document.getElementById("teacherCnic").value.trim();


        const subject =
            document.getElementById("teacherSubject").value.trim();


        if (!name || !cnic || !subject) {

            showNotification(
                "Please fill all teacher fields.",
                "error"
            );

            return;
        }


        try {

            const response = await fetch("/api/teachers", {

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


            if (!response.ok) {

                throw new Error("Failed to add teacher");

            }


            document
                .getElementById("teacherForm")
                .reset();


            showNotification(
                "Teacher added successfully!",
                "success"
            );


            loadTeachers();

            loadDashboard();

        }

        catch (error) {

            console.error(error);

            showNotification(
                "Unable to add teacher.",
                "error"
            );

        }

    }
);


// ===============================
// EDIT TEACHER
// ===============================

function editTeacher(id) {

    openEditModal("teacher", id);

}


// ===============================
// DELETE TEACHER
// ===============================

function deleteTeacher(id) {

    showDeleteModal(

        async function () {

            try {

                const response = await fetch(
                    `/api/teachers/${id}`,
                    {
                        method: "DELETE"
                    }
                );


                if (!response.ok) {

                    throw new Error("Delete failed");

                }


                showNotification(
                    "Teacher deleted successfully!",
                    "success"
                );


                loadTeachers();

                loadDashboard();

            }

            catch (error) {

                console.error(error);

                showNotification(
                    "Unable to delete teacher.",
                    "error"
                );

            }

        },

        "Do you really want to delete this teacher?"

    );

}


// ===============================
// GLOBAL SEARCH
// ===============================

async function searchRecords() {

    const searchInput =
        document.getElementById("globalSearch");


    const searchValue =
        searchInput.value.trim().toLowerCase();


    const resultsContainer =
        document.getElementById("searchResults");


    if (searchValue === "") {

        resultsContainer.innerHTML = `

            <div class="search-result">

                <h3>🔍 Search</h3>

                <p>
                    Please enter a name, roll number,
                    CNIC or subject.
                </p>

            </div>

        `;

        return;
    }


    try {

        const studentsResponse =
            await fetch("/api/students");


        const students =
            await studentsResponse.json();


        const teachersResponse =
            await fetch("/api/teachers");


        const teachers =
            await teachersResponse.json();


        const studentResults = students.filter(student =>

            student.name
                .toLowerCase()
                .includes(searchValue)

            ||

            String(student.rollNo)
                .toLowerCase()
                .includes(searchValue)

            ||

            String(student.class)
                .toLowerCase()
                .includes(searchValue)

        );


        const teacherResults = teachers.filter(teacher =>

            teacher.name
                .toLowerCase()
                .includes(searchValue)

            ||

            String(teacher.cnic)
                .toLowerCase()
                .includes(searchValue)

            ||

            teacher.subject
                .toLowerCase()
                .includes(searchValue)

        );


        if (
            studentResults.length === 0 &&
            teacherResults.length === 0
        ) {

            resultsContainer.innerHTML = `

                <div class="search-result">

                    <h3>❌ No Results Found</h3>

                    <p>
                        No student or teacher matches
                        "${searchValue}".
                    </p>

                </div>

            `;

            return;
        }


        resultsContainer.innerHTML = "";


        studentResults.forEach(student => {

            resultsContainer.innerHTML += `

                <div class="search-result">

                    <h3>👨‍🎓 Student</h3>

                    <p>
                        <strong>Name:</strong>
                        ${student.name}
                    </p>

                    <p>
                        <strong>Roll No:</strong>
                        ${student.rollNo}
                    </p>

                    <p>
                        <strong>Class:</strong>
                        ${student.class}
                    </p>

                </div>

            `;

        });


        teacherResults.forEach(teacher => {

            resultsContainer.innerHTML += `

                <div class="search-result">

                    <h3>👨‍🏫 Teacher</h3>

                    <p>
                        <strong>Name:</strong>
                        ${teacher.name}
                    </p>

                    <p>
                        <strong>CNIC:</strong>
                        ${teacher.cnic}
                    </p>

                    <p>
                        <strong>Subject:</strong>
                        ${teacher.subject}
                    </p>

                </div>

            `;

        });

    }

    catch (error) {

        console.error("Search error:", error);


        resultsContainer.innerHTML = `

            <div class="search-result">

                <h3>⚠️ Error</h3>

                <p>
                    Unable to search records.
                </p>

            </div>

        `;

    }

}


// ===============================
// CLOSE MODALS WHEN CLICKING OUTSIDE
// ===============================

document.getElementById("confirmModal").addEventListener(
    "click",
    function (event) {

        if (event.target === this) {

            closeDeleteModal();

        }

    }
);


document.getElementById("editModal").addEventListener(
    "click",
    function (event) {

        if (event.target === this) {

            closeEditModal();

        }

    }
);


// ===============================
// ESCAPE KEY
// ===============================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeDeleteModal();

        closeEditModal();

    }

});


// ===============================
// INITIAL LOAD
// ===============================

loadDashboard();
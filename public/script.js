// =========================
// Section Navigation
// =========================

function showSection(sectionId) {
  const sections = document.querySelectorAll("main > section");

  sections.forEach((section) => {
    section.classList.add("hidden");
  });

  document.getElementById(sectionId).classList.remove("hidden");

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

// =========================
// Dashboard
// =========================

async function loadDashboard() {
  try {
    const studentsResponse = await fetch("/api/students");
    const students = await studentsResponse.json();

    const teachersResponse = await fetch("/api/teachers");
    const teachers = await teachersResponse.json();

    document.getElementById("studentCount").textContent = students.length;
    document.getElementById("teacherCount").textContent = teachers.length;
  } catch (error) {
    console.error("Dashboard error:", error);
  }
}

// =========================
// Students
// =========================

async function loadStudents() {
  try {
    const response = await fetch("/api/students");
    const students = await response.json();

    const tableBody = document.getElementById("studentsTableBody");

    tableBody.innerHTML = "";

    students.forEach((student) => {
      tableBody.innerHTML += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.rollNo}</td>
                    <td>${student.class}</td>
                    <td>
                        <button class="action-btn edit-btn" onclick="editStudent(${student.id})">
                            ✏️ Edit
                        </button>

                        <button class="action-btn delete-btn" onclick="deleteStudent(${student.id})">
                            🗑️ Delete
                        </button>
                    </td>
                </tr>
            `;
    });
  } catch (error) {
    console.error("Error loading students:", error);
  }
}

// Add Student

document
  .getElementById("studentForm")
  .addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const rollNo = document.getElementById("studentRollNo").value;
    const studentClass = document.getElementById("studentClass").value;

    try {
      const response = await fetch("/api/students", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: name,
          rollNo: rollNo,
          class: studentClass,
        }),
      });

      const data = await response.json();

      alert(data.message);

      document.getElementById("studentForm").reset();

      loadStudents();
      loadDashboard();
    } catch (error) {
      console.error("Error adding student:", error);
    }
  });

// Edit Student

async function editStudent(id) {
  const name = prompt("Enter student name:");
  const rollNo = prompt("Enter roll number:");
  const studentClass = prompt("Enter class:");

  if (!name || !rollNo || !studentClass) {
    return;
  }

  try {
    const response = await fetch(`/api/students/${id}`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name: name,
        rollNo: rollNo,
        class: studentClass,
      }),
    });

    const data = await response.json();

    alert(data.message);

    loadStudents();
  } catch (error) {
    console.error("Error updating student:", error);
  }
}

// Delete Student

async function deleteStudent(id) {
  if (!confirm("Are you sure you want to delete this student?")) {
    return;
  }

  try {
    const response = await fetch(`/api/students/${id}`, {
      method: "DELETE",
    });

    const data = await response.json();

    alert(data.message);

    loadStudents();
    loadDashboard();
  } catch (error) {
    console.error("Error deleting student:", error);
  }
}

// =========================
// Teachers
// =========================

async function loadTeachers() {
  try {
    const response = await fetch("/api/teachers");
    const teachers = await response.json();

    const tableBody = document.getElementById("teachersTableBody");

    tableBody.innerHTML = "";

    teachers.forEach((teacher) => {
      tableBody.innerHTML += `
                <tr>
                    <td>${teacher.id}</td>
                    <td>${teacher.name}</td>
                    <td>${teacher.cnic}</td>
                    <td>${teacher.subject}</td>
                    <td>
                        <button class="action-btn edit-btn" onclick="editTeacher(${teacher.id})">
                            ✏️ Edit
                        </button>

                        <button class="action-btn delete-btn" onclick="deleteTeacher(${teacher.id})">
                             🗑️ Delete
                        </button>
                    </td>
                </tr>
            `;
    });
  } catch (error) {
    console.error("Error loading teachers:", error);
  }
}

// Add Teacher

document
  .getElementById("teacherForm")
  .addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("teacherName").value;
    const cnic = document.getElementById("teacherCnic").value;
    const subject = document.getElementById("teacherSubject").value;

    try {
      const response = await fetch("/api/teachers", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: name,
          cnic: cnic,
          subject: subject,
        }),
      });

      const data = await response.json();

      alert(data.message);

      document.getElementById("teacherForm").reset();

      loadTeachers();
      loadDashboard();
    } catch (error) {
      console.error("Error adding teacher:", error);
    }
  });

// Edit Teacher

async function editTeacher(id) {
  const name = prompt("Enter teacher name:");
  const cnic = prompt("Enter CNIC:");
  const subject = prompt("Enter subject:");

  if (!name || !cnic || !subject) {
    return;
  }

  try {
    const response = await fetch(`/api/teachers/${id}`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name: name,
        cnic: cnic,
        subject: subject,
      }),
    });

    const data = await response.json();

    alert(data.message);

    loadTeachers();
  } catch (error) {
    console.error("Error updating teacher:", error);
  }
}

// Delete Teacher

async function deleteTeacher(id) {
  if (!confirm("Are you sure you want to delete this teacher?")) {
    return;
  }

  try {
    const response = await fetch(`/api/teachers/${id}`, {
      method: "DELETE",
    });

    const data = await response.json();

    alert(data.message);

    loadTeachers();
    loadDashboard();
  } catch (error) {
    console.error("Error deleting teacher:", error);
  }
}

// =========================
// GLOBAL SEARCH
// =========================

async function searchRecords() {
  const searchInput = document.getElementById("globalSearch");
  const searchValue = searchInput.value.trim().toLowerCase();

  const resultsContainer = document.getElementById("searchResults");

  // Empty search
  if (searchValue === "") {
    resultsContainer.innerHTML = `
            <p>Please enter a name, roll number, CNIC or subject.</p>
        `;

    return;
  }

  try {
    // Get students
    const studentsResponse = await fetch("/api/students");
    const students = await studentsResponse.json();

    // Get teachers
    const teachersResponse = await fetch("/api/teachers");
    const teachers = await teachersResponse.json();

    // Search Students
    const studentResults = students.filter((student) => {
      return (
        student.name.toLowerCase().includes(searchValue) ||
        String(student.rollNo).toLowerCase().includes(searchValue) ||
        String(student.class).toLowerCase().includes(searchValue)
      );
    });

    // Search Teachers
    const teacherResults = teachers.filter((teacher) => {
      return (
        teacher.name.toLowerCase().includes(searchValue) ||
        String(teacher.cnic).toLowerCase().includes(searchValue) ||
        teacher.subject.toLowerCase().includes(searchValue)
      );
    });

    // No Results
    if (studentResults.length === 0 && teacherResults.length === 0) {
      resultsContainer.innerHTML = `
                <div class="search-result">
                    <h3>No Results Found</h3>
                    <p>No student or teacher matches "${searchValue}".</p>
                </div>
            `;

      return;
    }

    // Clear previous results
    resultsContainer.innerHTML = "";

    // Student Results
    studentResults.forEach((student) => {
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

    // Teacher Results
    teacherResults.forEach((teacher) => {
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
  } catch (error) {
    console.error("Search error:", error);

    resultsContainer.innerHTML = `
            <div class="search-result">
                <h3>Error</h3>
                <p>Unable to search records.</p>
            </div>
        `;
  }
}

// =========================
// Load Dashboard on Start
// =========================

loadDashboard();

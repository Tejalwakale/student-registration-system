// Get elements
const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const tableContainer = document.querySelector(".table-container");

// Load data from localStorage or initialize empty array
let students = JSON.parse(localStorage.getItem("students")) || [];

// Track edit mode
let editIndex = -1;

// Display data when page loads
window.onload = displayStudents;

// FORM SUBMIT
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const id = document.getElementById("studentId").value.trim();
  const email = document.getElementById("email").value.trim();
  const contact = document.getElementById("contact").value.trim();

  // ================= VALIDATION =================

  // Empty check
  if (!name || !id || !email || !contact) {
    alert("All fields are required!");
    return;
  }

  // Name validation (only letters)
  if (!/^[A-Za-z ]+$/.test(name)) {
    alert("Name must contain only letters.");
    return;
  }

  // ID validation (numbers only)
  if (!/^[0-9]+$/.test(id)) {
    alert("Student ID must be numeric.");
    return;
  }

  // Email validation
  if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) {
    alert("Enter a valid email.");
    return;
  }

  // Contact validation (min 10 digits)
  if (!/^[0-9]{10,}$/.test(contact)) {
    alert("Contact must be at least 10 digits.");
    return;
  }

  // Duplicate ID check (only when adding)
  if (editIndex === -1 && students.some(s => s.id === id)) {
    alert("Student ID already exists!");
    return;
  }

  // ================= ADD / UPDATE =================

  const student = { name, id, email, contact };

  if (editIndex === -1) {
    // Add new
    students.push(student);
    alert("Student added successfully!");
  } else {
    // Update existing
    students[editIndex] = student;
    editIndex = -1;
    alert("Student updated successfully!");
  }

  // Save to localStorage
  localStorage.setItem("students", JSON.stringify(students));

  form.reset();
  displayStudents();
});

// ================= DISPLAY FUNCTION =================
function displayStudents() {
  studentList.innerHTML = "";

  students.forEach((student, index) => {
    const row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.id}</td>
        <td>${student.email}</td>
        <td>${student.contact}</td>
        <td>
          <button class="edit" onclick="editStudent(${index})">Edit</button>
          <button class="delete" onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>
    `;
    studentList.innerHTML += row;
  });

  // ================= SCROLLBAR HANDLING =================
  // If more than 5 records → show scroll
  if (students.length > 5) {
    tableContainer.style.maxHeight = "300px";
    tableContainer.style.overflowY = "auto";
  } else {
    tableContainer.style.maxHeight = "none";
    tableContainer.style.overflowY = "hidden";
  }
}

// ================= DELETE FUNCTION =================
function deleteStudent(index) {
  if (confirm("Are you sure you want to delete this record?")) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
  }
}

// ================= EDIT FUNCTION =================
function editStudent(index) {
  const student = students[index];

  document.getElementById("name").value = student.name;
  document.getElementById("studentId").value = student.id;
  document.getElementById("email").value = student.email;
  document.getElementById("contact").value = student.contact;

  editIndex = index;
}

// ================= OPTIONAL: CLEAR ALL DATA =================
function clearAllData() {
  if (confirm("Delete all student records?")) {
    localStorage.removeItem("students");
    students = [];
    displayStudents();
  }
}
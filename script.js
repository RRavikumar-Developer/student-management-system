// ===============================
// Student Management System
// ===============================

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const search = document.getElementById("search");
const toast = document.getElementById("toast");
const photoInput = document.getElementById("photo");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

// ===============================
// Toast Notification
// ===============================

function showToast(message) {
  toast.innerText = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// ===============================
// Save Local Storage
// ===============================

function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
}

// ===============================
// Dashboard
// ===============================

function updateDashboard() {
  document.getElementById("totalStudents").innerText = students.length;

  let male = students.filter((s) => s.gender === "Male").length;

  let female = students.filter((s) => s.gender === "Female").length;

  document.getElementById("maleStudents").innerText = male;

  document.getElementById("femaleStudents").innerText = female;

  if (students.length === 0) {
    document.getElementById("averageAge").innerText = 0;
    return;
  }

  let totalAge = students.reduce((sum, s) => sum + Number(s.age), 0);

  document.getElementById("averageAge").innerText = Math.round(
    totalAge / students.length,
  );
}

// ===============================
// Display Students
// ===============================

function displayStudents(data = students) {
  table.innerHTML = "";

  data.forEach((student, index) => {
    table.innerHTML += `

        <tr>

        <td>${student.id}</td>

        <td>

        <img
    src="${student.photo || "https://via.placeholder.com/55"}"
    width="55"
    height="55"
    style="border-radius:50%; object-fit:cover;">

        </td>

        <td>${student.name}</td>

        <td>${student.email}</td>

        <td>${student.phone}</td>

        <td>${student.gender}</td>

        <td>${student.course}</td>

        <td>${student.department}</td>

        <td>${student.age}</td>

        <td>

<button
    class="editBtn"
    onclick="editStudent(${index})">
    Edit
</button>

<button
    class="deleteBtn"
    onclick="deleteStudent(${index})">
    Delete
</button>

</td>
        </tr>

        `;
  });

  updateDashboard();
}

// ===============================
// Add Student
// ===============================

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const file = photoInput.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = function (event) {
      const student = {
        id: document.getElementById("studentId").value,

        name: document.getElementById("studentName").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value,

        age: document.getElementById("age").value,

        gender: document.getElementById("gender").value,

        course: document.getElementById("course").value,

        department: document.getElementById("department").value,

        year: document.getElementById("year").value,

        address: document.getElementById("address").value,

        photo: event.target.result,
      };

      if (editIndex === -1) {
        // Add new student
        students.push(student);

        showToast("Student Added Successfully");
      } else {
        // Update existing student
        students[editIndex] = student;

        editIndex = -1;

        document.querySelector("#studentForm button[type='submit']").innerText =
          "Add Student";

        showToast("Student Updated Successfully");
      }

      saveStudents();

      displayStudents();

      form.reset();
    };

    reader.readAsDataURL(file);
  } else {
    const student = {
      id: document.getElementById("studentId").value,

      name: document.getElementById("studentName").value,

      email: document.getElementById("email").value,

      phone: document.getElementById("phone").value,

      age: document.getElementById("age").value,

      gender: document.getElementById("gender").value,

      course: document.getElementById("course").value,

      department: document.getElementById("department").value,

      year: document.getElementById("year").value,

      address: document.getElementById("address").value,

      photo: "",
    };

    students.push(student);

    saveStudents();

    displayStudents();

    form.reset();

    showToast("Student Added Successfully");
  }
});

// ===============================
// Edit Student
// ===============================

function editStudent(index) {
  const student = students[index];

  document.getElementById("studentId").value = student.id;
  document.getElementById("studentName").value = student.name;
  document.getElementById("email").value = student.email;
  document.getElementById("phone").value = student.phone;
  document.getElementById("age").value = student.age;
  document.getElementById("gender").value = student.gender;
  document.getElementById("course").value = student.course;
  document.getElementById("department").value = student.department;
  document.getElementById("year").value = student.year;
  document.getElementById("address").value = student.address;

  editIndex = index;

  document.querySelector("#studentForm button[type='submit']").innerText =
    "Update Student";

  document.getElementById("register").scrollIntoView({
    behavior: "smooth",
  });
}

// ===============================
// Delete Student
// ===============================

function deleteStudent(index) {
  if (confirm("Delete this student?")) {
    students.splice(index, 1);

    saveStudents();

    displayStudents();

    showToast("Student Deleted");
  }
}

// ===============================
// Search
// ===============================

search.addEventListener("keyup", function () {
  let keyword = search.value.toLowerCase();

  let filtered = students.filter(
    (student) =>
      student.name.toLowerCase().includes(keyword) ||
      student.id.toLowerCase().includes(keyword) ||
      student.course.toLowerCase().includes(keyword),
  );

  displayStudents(filtered);
});

// ===============================
// Load Data
// ===============================

displayStudents();

fetch('student.json')
  .then(response => response.json())
  .then(data => {
    data.forEach(student => {
      addRowToTable(student);
    });
  })
  .catch(error => {
    console.error('Failed to load student.json:', error);
  });

let editIndex = -1; // Track row being edited

function addRowToTable(student) {
  const tbody = document.querySelector("#recordsTable tbody");
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${student.studentId}</td>
    <td>${student.fullname}</td>
    <td>${student.course}</td>
    <td>${student.yearLevel}</td>
    <td>${student.units}</td>
    <td>${student.pricePerUnit.toFixed(2)}</td>
    <td>${student.totalAmount.toFixed(2)}</td>
    <td>
      <button class="btn btn-warning btn-xs editBtn">Edit</button>
      <button class="btn btn-danger btn-xs deleteBtn">Delete</button>
    </td>
  `;
  tbody.appendChild(row);
}

function isDuplicateStudentId(id) {
  const rows = document.querySelectorAll("#recordsTable tbody tr");
  for (let row of rows) {
    const existingId = row.children[0].textContent.trim();
    if (existingId === id) {
      return true;
    }
  }
  return false;
}

// Handle form submission
document.getElementById("tuitionForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const studentId = document.getElementById("studentId").value.trim();
  const fullName = document.getElementById("fullName").value.trim();
  const course = document.getElementById("course").value.trim();
  const yearLevel = document.getElementById("yearLevel").value;
  const units = parseFloat(document.getElementById("units").value);
  const price = parseFloat(document.getElementById("price").value);

  // Validation
  if (!studentId || !fullName || !course || !yearLevel || isNaN(units) || isNaN(price)) {
    alert("Please fill in all fields correctly.");
    return;
  }

  const total = units * price;

  if (editIndex === -1) {
    // New record - check for duplicate ID
    if (isDuplicateStudentId(studentId)) {
      alert("This Student ID already exists in the records.");
      return;
    }

    // Add to table
    addRowToTable({
      studentId: studentId,
      fullname: fullName,
      course: course,
      yearLevel: yearLevel,
      units: units,
      pricePerUnit: price,
      totalAmount: total
    });

    document.getElementById("result").innerHTML = `
      <div class="alert alert-success">
        <strong>Success!</strong> Student added.<br>
        ${fullName} (${studentId}) - ${course} - ${yearLevel}<br>
        Total Tuition: ₱${total.toFixed(2)}
      </div>
    `;
  } else {
    // Update existing record
    const row = document.querySelectorAll("#recordsTable tbody tr")[editIndex];
    row.children[0].textContent = studentId;
    row.children[1].textContent = fullName;
    row.children[2].textContent = course;
    row.children[3].textContent = yearLevel;
    row.children[4].textContent = units;
    row.children[5].textContent = price.toFixed(2);
    row.children[6].textContent = total.toFixed(2);

    document.getElementById("result").innerHTML = `
      <div class="alert alert-info">
        <strong>Updated!</strong> Student record updated.<br>
        ${fullName} (${studentId}) - ${course} - ${yearLevel}<br>
        Total Tuition: ₱${total.toFixed(2)}
      </div>
    `;

    editIndex = -1; // Reset edit mode
  }

  this.reset();
});

// Handle Edit
document.addEventListener("click", function(e) {
  if (e.target && e.target.classList.contains("editBtn")) {
    const row = e.target.closest("tr");
    editIndex = Array.from(row.parentNode.children).indexOf(row);

    document.getElementById("studentId").value = row.children[0].textContent;
    document.getElementById("fullName").value = row.children[1].textContent;
    document.getElementById("course").value = row.children[2].textContent;
    document.getElementById("yearLevel").value = row.children[3].textContent;
    document.getElementById("units").value = row.children[4].textContent;
    document.getElementById("price").value = row.children[5].textContent;
  }
});

// Handle Delete
document.addEventListener("click", function(e) {
  if (e.target && e.target.classList.contains("deleteBtn")) {
    if (confirm("Are you sure you want to delete this record?")) {
      e.target.closest("tr").remove();
    }
  }
});

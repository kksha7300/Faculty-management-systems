const token = localStorage.getItem("token");

// if no token, go back to login
if (!token) {
  window.location.href = "index.html";
}

// token has 3 parts, the middle one has user data (id and role)
const payload = JSON.parse(atob(token.split(".")[1]));
const role = payload.role;

document.getElementById("roleText").innerText = "Role: " + role;

// staff can only view, hide admin things
if (role !== "admin") {
  document.getElementById("adminSection").style.display = "none";
  document.getElementById("actionHead").style.display = "none";
}

function getHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: "Bearer " + token,
  };
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "index.html";
}

// common function to call api
async function callApi(url, method, body) {
  const res = await fetch(url, {
    method: method,
    headers: getHeaders(),
    body: body ? JSON.stringify(body) : undefined,
  });

  // token expired or wrong
  if (res.status === 401) {
    alert("Session expired, please login again");
    logout();
    return null;
  }

  const data = await res.json();

  if (!res.ok) {
    alert(data.message);
    return null;
  }

  return data;
}

// ---------- load dropdowns ----------
async function loadDepartments() {
  const depts = await callApi("/api/departments", "GET");
  if (!depts) return;

  let options = "";
  depts.forEach((d) => {
    options += `<option value="${d._id}">${d.name}</option>`;
  });

  document.getElementById("subDept").innerHTML = options;
  document.getElementById("facDept").innerHTML = options;
}

async function loadDesignations() {
  const list = await callApi("/api/designations", "GET");
  if (!list) return;

  let options = "";
  list.forEach((d) => {
    options += `<option value="${d._id}">${d.title}</option>`;
  });

  document.getElementById("facDesig").innerHTML = options;
}

async function loadSubjects() {
  const list = await callApi("/api/subjects", "GET");
  if (!list) return;

  let options = "";
  list.forEach((s) => {
    options += `<option value="${s._id}">${s.name} (${s.code})</option>`;
  });

  document.getElementById("facSubjects").innerHTML = options;
}

// ---------- faculty table ----------
async function loadFaculty() {
  const list = await callApi("/api/faculty", "GET");
  if (!list) return;

  let rows = "";

  list.forEach((f) => {
    let subjectNames = "";
    f.subjects.forEach((s) => {
      subjectNames += s.name + ", ";
    });

    let deptName = f.department ? f.department.name : "-";
    let desigName = f.designation ? f.designation.title : "-";

    rows += `
      <tr>
        <td>${f.name}</td>
        <td>${f.email}</td>
        <td>${f.phone || "-"}</td>
        <td>${deptName}</td>
        <td>${desigName}</td>
        <td>${subjectNames || "-"}</td>
    `;

    if (role === "admin") {
      rows += `<td><button class="del-btn" onclick="deleteFaculty('${f._id}')">Delete</button></td>`;
    }

    rows += `</tr>`;
  });

  document.getElementById("facultyTable").innerHTML = rows;
}

// ---------- add things ----------
async function addDepartment() {
  const name = document.getElementById("deptName").value;
  const description = document.getElementById("deptDesc").value;

  const data = await callApi("/api/departments", "POST", { name, description });

  if (data) {
    alert("Department added");
    document.getElementById("deptName").value = "";
    document.getElementById("deptDesc").value = "";
    loadDepartments();
  }
}

async function addDesignation() {
  const title = document.getElementById("desigTitle").value;

  const data = await callApi("/api/designations", "POST", { title });

  if (data) {
    alert("Designation added");
    document.getElementById("desigTitle").value = "";
    loadDesignations();
  }
}

async function addSubject() {
  const name = document.getElementById("subName").value;
  const code = document.getElementById("subCode").value;
  const department = document.getElementById("subDept").value;

  const data = await callApi("/api/subjects", "POST", { name, code, department });

  if (data) {
    alert("Subject added");
    document.getElementById("subName").value = "";
    document.getElementById("subCode").value = "";
    loadSubjects();
  }
}

async function addFaculty() {
  const name = document.getElementById("facName").value;
  const email = document.getElementById("facEmail").value;
  const phone = document.getElementById("facPhone").value;
  const qualification = document.getElementById("facQual").value;
  const department = document.getElementById("facDept").value;
  const designation = document.getElementById("facDesig").value;

  // get all selected subjects
  const subjects = [];
  const selectBox = document.getElementById("facSubjects");
  for (let i = 0; i < selectBox.options.length; i++) {
    if (selectBox.options[i].selected) {
      subjects.push(selectBox.options[i].value);
    }
  }

  const data = await callApi("/api/faculty", "POST", {
    name,
    email,
    phone,
    qualification,
    department,
    designation,
    subjects,
  });

  if (data) {
    alert("Faculty added");
    document.getElementById("facName").value = "";
    document.getElementById("facEmail").value = "";
    document.getElementById("facPhone").value = "";
    document.getElementById("facQual").value = "";
    loadFaculty();
  }
}

async function deleteFaculty(id) {
  if (!confirm("Are you sure you want to delete?")) return;

  const data = await callApi("/api/faculty/" + id, "DELETE");

  if (data) {
    loadFaculty();
  }
}

// run when page opens
loadDepartments();
loadDesignations();
loadSubjects();
loadFaculty();
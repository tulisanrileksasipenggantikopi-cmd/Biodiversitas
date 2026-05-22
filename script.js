// script.js - Assignment manager
// Handles adding, rendering, persisting assignments in localStorage

// Assignment schema
class Assignment {
  constructor(id, student, title, due, desc, link1 = "", link2 = "", link3 = "", completed = false) {
    this.id = id;
    this.student = student;
    this.title = title;
    this.due = due;
    this.desc = desc;
    this.link1 = link1;
    this.link2 = link2;
    this.link3 = link3;
    this.completed = completed;
  }
}

const STORAGE_KEY = "assignments";
let assignments = [];

function loadAssignments() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    try {
      assignments = JSON.parse(data);
    } catch (e) {
      console.error("Failed to parse assignments", e);
      assignments = [];
    }
  }
}

function saveAssignments() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
}

function renderList() {
  const list = document.getElementById("assignmentList");
  list.innerHTML = "";
  assignments.forEach((a) => {
    const li = document.createElement("li");
    li.className = "assignment-card";
    li.dataset.id = a.id;

    const header = document.createElement("div");
    header.className = "assignment-header";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "custom-checkbox";
    checkbox.checked = a.completed;
    checkbox.addEventListener("change", () => toggleComplete(a.id));
    const title = document.createElement("span");
    title.className = "assignment-title";
    title.textContent = a.title + (a.student ? ` (${a.student})` : "");
    header.appendChild(checkbox);
    header.appendChild(title);

    const meta = document.createElement("div");
    meta.className = "assignment-meta";
    meta.textContent = `Due: ${a.due || "-"}`;
    if (a.desc) {
      const desc = document.createElement("p");
      desc.textContent = a.desc;
      meta.appendChild(desc);
    }
    if (a.link1) {
      const linkEl1 = document.createElement("a");
      linkEl1.href = a.link1;
      linkEl1.textContent = "Link 1";
      linkEl1.target = "_blank";
      linkEl1.rel = "noopener";
      linkEl1.style.display = "block";
      linkEl1.style.marginTop = "0.4rem";
      meta.appendChild(linkEl1);
    }
    if (a.link2) {
      const linkEl2 = document.createElement("a");
      linkEl2.href = a.link2;
      linkEl2.textContent = "Link 2";
      linkEl2.target = "_blank";
      linkEl2.rel = "noopener";
      linkEl2.style.display = "block";
      linkEl2.style.marginTop = "0.4rem";
      meta.appendChild(linkEl2);
    }
    if (a.link3) {
      const linkEl3 = document.createElement("a");
      linkEl3.href = a.link3;
      linkEl3.textContent = "Link 3";
      linkEl3.target = "_blank";
      linkEl3.rel = "noopener";
      linkEl3.style.display = "block";
      linkEl3.style.marginTop = "0.4rem";
      meta.appendChild(linkEl3);
    }

    const actions = document.createElement("div");
    actions.className = "assignment-actions";
    const editBtn = document.createElement("button");
    editBtn.title = "Edit";
    editBtn.innerHTML = "✏️";
    editBtn.addEventListener("click", () => editAssignment(a.id));
    const delBtn = document.createElement("button");
    delBtn.title = "Delete";
    delBtn.innerHTML = "🗑️";
    delBtn.addEventListener("click", () => deleteAssignment(a.id));
    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    li.appendChild(header);
    li.appendChild(meta);
    li.appendChild(actions);
    list.appendChild(li);
  });
}

function addAssignment() {
  const student = document.getElementById("student").value.trim();
  const title = document.getElementById("title").value.trim();
  const due = document.getElementById("due").value;
  const desc = document.getElementById("desc").value.trim();
  const link1 = document.getElementById("link1").value.trim();
  const link2 = document.getElementById("link2").value.trim();
  const link3 = document.getElementById("link3").value.trim();
  if (!title) return alert("Judul tugas wajib diisi");
  const id = Date.now().toString();
  const newAssign = new Assignment(id, student, title, due, desc, link1, link2, link3);
  assignments.push(newAssign);
  saveAssignments();
  renderList();
  // clear inputs
  document.getElementById("student").value = "";
  document.getElementById("title").value = "";
  document.getElementById("due").value = "";
  document.getElementById("desc").value = "";
  document.getElementById("link1").value = "";
  document.getElementById("link2").value = "";
  document.getElementById("link3").value = "";
}

function toggleComplete(id) {
  const assign = assignments.find((a) => a.id === id);
  if (assign) {
    assign.completed = !assign.completed;
    saveAssignments();
    renderList();
  }
}

function deleteAssignment(id) {
  if (!confirm("Hapus tugas ini?")) return;
  assignments = assignments.filter((a) => a.id !== id);
  saveAssignments();
  renderList();
}

function editAssignment(id) {
  const assign = assignments.find((a) => a.id === id);
  if (!assign) return;
  const newTitle = prompt("Judul baru:", assign.title);
  if (newTitle !== null) assign.title = newTitle.trim();
  const newStudent = prompt("Nama siswa (opsional):", assign.student);
  if (newStudent !== null) assign.student = newStudent.trim();
  const newDue = prompt("Tanggal jatuh tempo (YYYY-MM-DD):", assign.due);
  if (newDue !== null) assign.due = newDue;
  const newDesc = prompt("Deskripsi (opsional):", assign.desc);
  if (newDesc !== null) assign.desc = newDesc.trim();
  const newLink1 = prompt("Link 1 (opsional):", assign.link1);
  if (newLink1 !== null) assign.link1 = newLink1.trim();
  const newLink2 = prompt("Link 2 (opsional):", assign.link2);
  if (newLink2 !== null) assign.link2 = newLink2.trim();
  const newLink3 = prompt("Link 3 (opsional):", assign.link3);
  if (newLink3 !== null) assign.link3 = newLink3.trim();
  saveAssignments();
  renderList();
}

function exportAssignments() {
  const dataStr = JSON.stringify(assignments, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "assignments.json";
  a.click();
  URL.revokeObjectURL(url);
}

function importAssignments(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const imported = JSON.parse(e.target.result);
      if (Array.isArray(imported)) {
        assignments = imported;
        saveAssignments();
        renderList();
      }
    } catch (err) {
      alert("Gagal mengimpor: format tidak valid");
    }
  };
  reader.readAsText(file);
}

// Event bindings
document.getElementById("addBtn").addEventListener("click", addAssignment);
document.getElementById("exportBtn").addEventListener("click", exportAssignments);
document.getElementById("importBtn").addEventListener("click", () => {
  document.getElementById("importInput").click();
});
document.getElementById("importInput").addEventListener("change", importAssignments);

// Init
loadAssignments();
renderList();

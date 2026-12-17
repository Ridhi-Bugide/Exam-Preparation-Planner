// All data is kept in these variables.
// It is cleared when the page is refreshed (nothing is saved in the browser).
let users = [];    // every registered user
let user = null;   // the user who is logged in now

// Shortcut to find an element by its id
function get(id) {
  return document.getElementById(id);
}

// Makes typed text safe to show inside HTML
function safe(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

// ---------- Login and Register ----------
function login(event) {
  event.preventDefault();
  const name = get("username").value.trim().toLowerCase();
  const password = get("password").value;

  const found = users.find(u => u.name === name && u.password === password);
  if (found) {
    openApp(found);
  } else {
    get("message").textContent = "Wrong username or password.";
  }
}

function register() {
  const name = get("username").value.trim().toLowerCase();
  const password = get("password").value;

  if (name.length < 3 || password.length < 4) {
    get("message").textContent = "Username needs 3+ characters and password 4+.";
    return;
  }
  if (users.find(u => u.name === name)) {
    get("message").textContent = "Username already exists.";
    return;
  }

  const newUser = { name: name, password: password, subjects: [], exams: [], tasks: [] };
  users.push(newUser);
  openApp(newUser);
}

function openApp(loggedInUser) {
  user = loggedInUser;
  get("loginPage").hidden = true;
  get("appPage").hidden = false;
  get("welcome").textContent = "Hello, " + user.name;
  get("username").value = "";
  get("password").value = "";
  get("message").textContent = "";
  fillSelects();
  refresh();
}

function logout() {
  user = null;
  get("loginPage").hidden = false;
  get("appPage").hidden = true;
}

// ---------- Subjects ----------
function addSubject(event) {
  event.preventDefault();
  const name = get("subjectName").value.trim();
  if (name === "") return;

  for (let i = 0; i < user.subjects.length; i++) {
    if (user.subjects[i].toLowerCase() === name.toLowerCase()) {
      alert("This subject already exists.");
      return;
    }
  }

  user.subjects.push(name);
  get("subjectName").value = "";
  fillSelects();
  refresh();
}

function deleteSubject(index) {
  if (!confirm("Delete this subject with its exams and tasks?")) return;

  const name = user.subjects[index];
  user.subjects.splice(index, 1);
  user.exams = user.exams.filter(e => e.subject !== name);
  user.tasks = user.tasks.filter(t => t.subject !== name);
  fillSelects();
  refresh();
}

// Puts the subject names into the two drop-down lists
function fillSelects() {
  let options = '<option value="">Select subject</option>';
  for (let i = 0; i < user.subjects.length; i++) {
    options += "<option>" + safe(user.subjects[i]) + "</option>";
  }
  get("examSubject").innerHTML = options;
  get("taskSubject").innerHTML = options;
}

// ---------- Exams ----------
function addExam(event) {
  event.preventDefault();
  const subject = get("examSubject").value;
  const title = get("examTitle").value.trim();
  const date = get("examDate").value;
  if (subject === "" || title === "" || date === "") return;

  if (new Date(date) <= new Date()) {
    alert("Please choose a future date and time.");
    return;
  }

  user.exams.push({ subject: subject, title: title, date: date });
  // Keep the nearest exam at the top
  user.exams.sort((a, b) => new Date(a.date) - new Date(b.date));
  get("examTitle").value = "";
  get("examDate").value = "";
  refresh();
}

function deleteExam(index) {
  user.exams.splice(index, 1);
  refresh();
}

// ---------- Tasks ----------
function addTask(event) {
  event.preventDefault();
  const subject = get("taskSubject").value;
  const text = get("taskText").value.trim();
  if (subject === "" || text === "") return;

  user.tasks.push({ subject: subject, text: text, done: false });
  get("taskText").value = "";
  refresh();
}

function toggleTask(index) {
  user.tasks[index].done = !user.tasks[index].done;
  refresh();
}

function deleteTask(index) {
  user.tasks.splice(index, 1);
  refresh();
}

// ---------- Show everything on the page ----------
// Counts finished tasks. If a subject is given, only that subject is counted.
function getProgress(subject) {
  let total = 0;
  let done = 0;
  for (let i = 0; i < user.tasks.length; i++) {
    const task = user.tasks[i];
    if (subject === undefined || task.subject === subject) {
      total++;
      if (task.done) done++;
    }
  }
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return { total: total, done: done, percent: percent };
}

function refresh() {
  // Subject list
  let html = "";
  for (let i = 0; i < user.subjects.length; i++) {
    const name = user.subjects[i];
    const p = getProgress(name);
    html += '<li><div class="info">' + safe(name) +
      "<small>" + p.done + "/" + p.total + " tasks done (" + p.percent + "%)</small>" +
      '<progress max="100" value="' + p.percent + '"></progress></div>' +
      '<button class="delete" onclick="deleteSubject(' + i + ')">Delete</button></li>';
  }
  get("subjectList").innerHTML = html;

  // Exam list
  html = "";
  for (let i = 0; i < user.exams.length; i++) {
    const exam = user.exams[i];
    html += '<li><div class="info">' + safe(exam.subject) + ": " + safe(exam.title) +
      "<small>" + new Date(exam.date).toLocaleString() + "</small>" +
      '<span class="countdown" data-date="' + exam.date + '"></span></div>' +
      '<button class="delete" onclick="deleteExam(' + i + ')">Delete</button></li>';
  }
  get("examList").innerHTML = html;

  // Task list
  html = "";
  for (let i = 0; i < user.tasks.length; i++) {
    const task = user.tasks[i];
    html += '<li class="' + (task.done ? "done" : "") + '">' +
      '<input type="checkbox" ' + (task.done ? "checked" : "") + ' onchange="toggleTask(' + i + ')">' +
      '<div class="info">' + safe(task.text) + "<small>" + safe(task.subject) + "</small></div>" +
      '<button class="delete" onclick="deleteTask(' + i + ')">Delete</button></li>';
  }
  get("taskList").innerHTML = html;

  // Summary numbers
  const all = getProgress();
  get("statSubjects").textContent = user.subjects.length;
  get("statTasks").textContent = all.done + "/" + all.total;
  get("statProgress").textContent = all.percent + "%";
  get("overallBar").value = all.percent;

  updateCountdowns();
}

// ---------- Countdown timers ----------
function updateCountdowns() {
  if (user === null) return;

  const spans = document.querySelectorAll(".countdown");
  for (let i = 0; i < spans.length; i++) {
    const seconds = Math.floor((new Date(spans[i].dataset.date) - new Date()) / 1000);

    if (seconds <= 0) {
      spans[i].textContent = "Exam time has passed";
      spans[i].className = "countdown over";
    } else {
      const days = Math.floor(seconds / 86400);
      const hours = Math.floor((seconds % 86400) / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      spans[i].textContent = days + "d " + hours + "h " + minutes + "m " + (seconds % 60) + "s left";
      // Orange when less than 3 days are left
      spans[i].className = days < 3 ? "countdown urgent" : "countdown";
    }
  }

  // Number of exams that have not happened yet
  const upcoming = user.exams.filter(e => new Date(e.date) > new Date());
  get("statExams").textContent = upcoming.length;
}

// Update the countdowns every second
setInterval(updateCountdowns, 1000);

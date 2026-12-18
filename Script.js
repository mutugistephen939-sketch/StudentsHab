
// ======================================
// STUDENTHUB - COMPLETE JAVASCRIPT
// ======================================

// SAFE LOCAL STORAGE
function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        console.error("Could not load:", key, error);
        return fallback;
    }
}

function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        alert("Unable to save your information. Please check your browser storage.");
        console.error(error);
    }
}

// ======================================
// STUDENT PROFILE
// ======================================

const profileForm = document.getElementById("profileForm");
const studentName = document.getElementById("studentName");
const studentSchool = document.getElementById("studentSchool");
const studentClass = document.getElementById("studentClass");
const profileDisplay = document.getElementById("profileDisplay");

let studentProfile = loadData("studentHubProfile", {});

function displayStudentProfile() {
    if (!profileDisplay) return;

    profileDisplay.innerHTML = "";

    if (
        studentProfile.name &&
        studentProfile.school &&
        studentProfile.studentClass
    ) {
        const card = document.createElement("div");
        card.className = "task-item";

        const details = document.createElement("div");
        details.className = "task-details";

        const name = document.createElement("span");
        name.textContent = "Welcome, " + studentProfile.name + "! 🎓";

        const school = document.createElement("small");
        school.textContent = "School: " + studentProfile.school;

        const className = document.createElement("small");
        className.textContent = "Class/Year: " + studentProfile.studentClass;

        details.append(name, school, className);
        card.appendChild(details);
        profileDisplay.appendChild(card);
    } else {
        profileDisplay.textContent =
            "Your profile details will appear here after saving.";
    }
}

if (profileForm) {
    studentName.value = studentProfile.name || "";
    studentSchool.value = studentProfile.school || "";
    studentClass.value = studentProfile.studentClass || "";

    profileForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const newProfile = {
            name: studentName.value.trim(),
            school: studentSchool.value.trim(),
            studentClass: studentClass.value
        };

        if (
            !newProfile.name ||
            !newProfile.school ||
            !newProfile.studentClass
        ) {
            alert("Please complete all profile fields.");
            return;
        }

        studentProfile = newProfile;
        saveData("studentHubProfile", studentProfile);
        displayStudentProfile();
        updateWelcome();

        alert("Your StudentHub profile has been saved!");
    });

    displayStudentProfile();
}

// ======================================
// SMART WELCOME, DATE AND LIVE CLOCK
// ======================================

function updateWelcome() {
    const greetingText = document.getElementById("greetingText");
    const currentDate = document.getElementById("currentDate");
    const currentTime = document.getElementById("currentTime");

    const now = new Date();
    const hour = now.getHours();

    let greeting;

    if (hour < 12) {
        greeting = "Good morning! ☀️";
    } else if (hour < 17) {
        greeting = "Good afternoon! 🌤️";
    } else {
        greeting = "Good evening! 🌙";
    }

    if (studentProfile.name) {
        greeting += " " + studentProfile.name;
    }

    if (greetingText) {
        greetingText.textContent = greeting;
    }

    if (currentDate) {
        currentDate.textContent = now.toLocaleDateString("en-KE", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
    }

    if (currentTime) {
        currentTime.textContent = "Current time: " +
            now.toLocaleTimeString("en-KE", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true
            });
    }
}

updateWelcome();
setInterval(updateWelcome, 1000);

// ======================================
// STUDY TASK MANAGER
// ======================================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskCategory = document.getElementById("taskCategory");
const taskDate = document.getElementById("taskDate");
const taskFilter = document.getElementById("taskFilter");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

let tasks = loadData("studentHubTasks", []);

function saveTasks() {
    saveData("studentHubTasks", tasks);
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    if (totalTasks) totalTasks.textContent = total;
    if (completedTasks) completedTasks.textContent = completed;
    if (pendingTasks) pendingTasks.textContent = pending;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    if (progressText) {
        progressText.textContent = percentage + "%";
    }

    if (progressFill) {
        progressFill.style.width = percentage + "%";
    }
}

function displayTasks() {
    if (!taskList) return;

    taskList.innerHTML = "";

    const filter = taskFilter ? taskFilter.value : "all";

    let filteredTasks = tasks;

    if (filter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (filter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (emptyMessage) {
        emptyMessage.style.display =
            filteredTasks.length === 0 ? "block" : "none";

        emptyMessage.textContent = tasks.length === 0
            ? "No tasks yet. Add your first study task!"
            : "No tasks found in this category.";
    }

    filteredTasks.forEach(function(task) {
        const item = document.createElement("li");
        item.className = "task-item";

        if (task.completed) {
            item.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = Boolean(task.completed);
        checkbox.setAttribute("aria-label", "Mark task complete");

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        const details = document.createElement("div");
        details.className = "task-details";

        const name = document.createElement("span");
        name.textContent = task.text;

        const category = document.createElement("small");
        category.textContent = "Subject: " + task.category;

        const date = document.createElement("small");
        date.textContent = "Due: " + task.date;

        details.append(name, category, date);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(entry => entry.id !== task.id);
            saveTasks();
            displayTasks();
        });

        item.append(checkbox, details, deleteButton);
        taskList.appendChild(item);
    });

    updateStats();
}

if (taskForm) {
    taskForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const text = taskInput.value.trim();
        const category = taskCategory.value;
        const date = taskDate.value;

        if (!text || !category || !date) {
            alert("Please complete all task fields.");
            return;
        }

        tasks.push({
            id: Date.now(),
            text: text,
            category: category,
            date: date,
            completed: false
        });

        saveTasks();
        displayTasks();
        taskForm.reset();
    });
}

if (taskFilter) {
    taskFilter.addEventListener("change", displayTasks);
}

displayTasks();

// ======================================
// STUDY TIMETABLE
// ======================================

const scheduleForm = document.getElementById("scheduleForm");
const scheduleSubject = document.getElementById("scheduleSubject");
const scheduleDay = document.getElementById("scheduleDay");
const scheduleTime = document.getElementById("scheduleTime");
const scheduleList = document.getElementById("scheduleList");
const scheduleEmpty = document.getElementById("scheduleEmpty");

let schedules = loadData("studentHubSchedules", []);

function saveSchedules() {
    saveData("studentHubSchedules", schedules);
}

function displaySchedules() {
    if (!scheduleList) return;

    scheduleList.innerHTML = "";

    if (scheduleEmpty) {
        scheduleEmpty.style.display =
            schedules.length === 0 ? "block" : "none";
    }

    schedules.forEach(function(lesson) {
        const item = document.createElement("li");
        item.className = "task-item";

        const details = document.createElement("div");
        details.className = "task-details";

        const subject = document.createElement("span");
        subject.textContent = lesson.subject;

        const day = document.createElement("small");
        day.textContent = "Day: " + lesson.day;

        const time = document.createElement("small");
        time.textContent = "Time: " + lesson.time;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            schedules = schedules.filter(
                entry => entry.id !== lesson.id
            );

            saveSchedules();
            displaySchedules();
        });

        details.append(subject, day, time);
        item.append(details, deleteButton);
        scheduleList.appendChild(item);
    });
}

if (scheduleForm) {
    scheduleForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const lesson = {
            id: Date.now(),
            subject: scheduleSubject.value.trim(),
            day: scheduleDay.value,
            time: scheduleTime.value
        };

        if (!lesson.subject || !lesson.day || !lesson.time) {
            alert("Please complete all timetable fields.");
            return;
        }

        schedules.push(lesson);

        saveSchedules();
        displaySchedules();
        scheduleForm.reset();
    });
}

displaySchedules();

// ======================================
// STUDY NOTES
// ======================================

const notesForm = document.getElementById("notesForm");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const notesList = document.getElementById("notesList");
const notesEmpty = document.getElementById("notesEmpty");

let notes = loadData("studentHubNotes", []);

function saveNotes() {
    saveData("studentHubNotes", notes);
}

function displayNotes() {
    if (!notesList) return;

    notesList.innerHTML = "";

    if (notesEmpty) {
        notesEmpty.style.display =
            notes.length === 0 ? "block" : "none";
    }

    notes.forEach(function(note) {
        const card = document.createElement("div");
        card.className = "note-card";

        const details = document.createElement("div");
        details.className = "task-details";

        const title = document.createElement("span");
        title.textContent = note.title;

        const content = document.createElement("p");
        content.textContent = note.content;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            notes = notes.filter(entry => entry.id !== note.id);
            saveNotes();
            displayNotes();
        });

        details.append(title, content);
        card.append(details, deleteButton);
        notesList.appendChild(card);
    });
}

if (notesForm) {
    notesForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const newNote = {
            id: Date.now(),
            title: noteTitle.value.trim(),
            content: noteContent.value.trim()
        };

        if (!newNote.title || !newNote.content) {
            alert("Please complete both note fields.");
            return;
        }

        notes.push(newNote);

        saveNotes();
        displayNotes();
        notesForm.reset();
    });
}

displayNotes();

console.log("StudentHub is running successfully!");

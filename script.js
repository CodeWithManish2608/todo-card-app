// ===============================
// GLOBAL STATE
// ===============================
let tasks = [];
let currentEditingId = null;

// ===============================
// DOM REFERENCES
// ===============================
const addButton = document.getElementById("add-btn");
const overlay = document.getElementById("overlay");
const modal = document.getElementById("task-modal");
const todoList = document.getElementById("todo-list");
const cancelBtn = document.getElementById("cancel-task");

const saveTaskBtn = document.getElementById("save-task");
const titleInput = document.getElementById("modal-title");
const descInput = document.getElementById("modal-desc");

// ===============================
// STORAGE FUNCTIONS
// ===============================
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = saved;
    tasks.forEach(task => createTaskCard(task));
}

// ===============================
// MODAL CONTROL
// ===============================
function openModal() {
    overlay.classList.remove("hidden");
    modal.classList.remove("hidden");
}

function closeModal() {
    overlay.classList.add("hidden");
    modal.classList.add("hidden");
    titleInput.value = "";
    descInput.value = "";
    currentEditingId = null;
}

// ===============================
// CARD CREATION
// ===============================
function createTaskCard(task) {

    const card = document.createElement("div");
    card.classList.add("task-card");
    card.dataset.id = task.id;

    const titleEl = document.createElement("div");
    titleEl.classList.add("task-title");
    titleEl.textContent = task.title;

    const descEl = document.createElement("div");
    descEl.classList.add("task-desc");
    descEl.textContent = task.description;

    const actions = document.createElement("div");
    actions.classList.add("card-actions");

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";

    // EDIT
    editBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        currentEditingId = task.id;

        titleInput.value = task.title;
        descInput.value = task.description;

        openModal();
    });

    // DELETE
    deleteBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        tasks = tasks.filter(t => t.id !== task.id);
        card.remove();
        saveTasks();
    });

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    card.appendChild(titleEl);
    card.appendChild(descEl);
    card.appendChild(actions);

    // EXPAND / COLLAPSE
    card.addEventListener("click", function () {
        card.classList.toggle("expanded");
    });

    todoList.appendChild(card);
}

// ===============================
// SAVE TASK (ADD + EDIT)
// ===============================
saveTaskBtn.addEventListener("click", function () {

    const title = titleInput.value.trim();
    const desc = descInput.value.trim();

    if (title === "") {
        alert("Title is required");
        return;
    }

    if (currentEditingId) {
        // EDIT MODE
        const task = tasks.find(t => t.id === currentEditingId);
        task.title = title;
        task.description = desc;

        todoList.innerHTML = "";
        tasks.forEach(createTaskCard);
    } else {
        // ADD MODE
        const newTask = {
            id: Date.now(),
            title,
            description: desc
        };
        tasks.push(newTask);
        createTaskCard(newTask);
    }

    saveTasks();
    closeModal();
});

// ===============================
// PAGE LOAD
// ===============================
document.addEventListener("DOMContentLoaded", function () {
    loadTasks();

    addButton.addEventListener("click", openModal);
    cancelBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", closeModal);
});

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let filtered = tasks.filter(task => {
        if (currentFilter === "completed") return task.done;
        if (currentFilter === "pending") return !task.done;
        return true;
    });

    filtered.forEach((task, index) => {
        let li = document.createElement("li");
        li.className = `priority-${task.priority}`;

        li.innerHTML = `
            <span onclick="toggleTask(${index})" class="${task.done ? 'completed' : ''}">
                ${task.text} (${task.priority})
            </span>
            <div>
                <button onclick="editTask(${index})">✏️</button>
                <button onclick="deleteTask(${index})">❌</button>
            </div>
        `;

        list.appendChild(li);
    });

    updateProgress();
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    let priority = document.getElementById("priority").value;

    let text = input.value.trim();
    if (text === "" || tasks.length >= 15) return;

    tasks.push({ text, priority, done: false });
    input.value = "";

    renderTasks();
}

function toggleTask(index) {
    tasks[index].done = !tasks[index].done;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function editTask(index) {
    let newText = prompt("Edit task:", tasks[index].text);
    if (newText) {
        tasks[index].text = newText;
        renderTasks();
    }
}

function filterTasks(type) {
    currentFilter = type;
    renderTasks();
}

function updateProgress() {
    let done = tasks.filter(t => t.done).length;
    let total = tasks.length;

    document.getElementById("progressText").innerText = `${done}/${total} Completed`;

    let percent = total === 0 ? 0 : (done / total) * 100;
    document.getElementById("progressBar").style.width = percent + "%";
}

renderTasks();
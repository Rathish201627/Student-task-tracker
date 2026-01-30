const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");
const emptyState = document.getElementById("emptyState");

// Load saved tasks
window.onload = () => {
    taskList.innerHTML = localStorage.getItem("tasks") || "";
    updateCounter();
    toggleEmptyState();
};

function addTask() {
    if (taskInput.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = taskInput.value + "<span> ❌</span>";

    // Mark complete
    li.onclick = () => {
        li.classList.toggle("completed");
        saveTasks();
        updateCounter();
    };

    // Delete task
    li.querySelector("span").onclick = (e) => {
        e.stopPropagation();
        li.remove();
        saveTasks();
        updateCounter();
        toggleEmptyState();
    };

    taskList.appendChild(li);
    taskInput.value = "";
    saveTasks();
    updateCounter();
    toggleEmptyState();
}

function saveTasks() {
    localStorage.setItem("tasks", taskList.innerHTML);
}

function updateCounter() {
    const totalTasks = taskList.children.length;
    const completedTasks = taskList.querySelectorAll('.completed').length;
    taskCounter.textContent = `Tasks: ${totalTasks} (${completedTasks} completed)`;
}

function toggleEmptyState() {
    if (taskList.children.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }
}

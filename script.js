const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");
const emptyState = document.getElementById("emptyState");

// Load tasks from backend
window.onload = async () => {
    await loadTasks();
};

async function loadTasks() {
    try {
        const response = await fetch('/tasks');
        const tasks = await response.json();
        displayTasks(tasks);
    } catch (error) {
        console.error('Error loading tasks:', error);
    }
}

function displayTasks(tasks) {
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerHTML = task.title + "<span> ❌</span>";
        li.dataset.id = task.id;
        if (task.completed) {
            li.classList.add("completed");
        }

        // Mark complete
        li.onclick = () => {
            toggleComplete(task.id);
        };

        // Delete task
        li.querySelector("span").onclick = (e) => {
            e.stopPropagation();
            deleteTask(task.id);
        };

        taskList.appendChild(li);
    });
    updateCounter();
    toggleEmptyState();
}

async function addTask() {
    if (taskInput.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    try {
        const response = await fetch('/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title: taskInput.value.trim() })
        });
        const newTask = await response.json();
        taskInput.value = "";
        await loadTasks(); // Reload to show new task
    } catch (error) {
        console.error('Error adding task:', error);
    }
}

async function toggleComplete(id) {
    try {
        await fetch(`/tasks/${id}`, {
            method: 'PUT'
        });
        await loadTasks(); // Reload to update
    } catch (error) {
        console.error('Error completing task:', error);
    }
}

async function deleteTask(id) {
    try {
        await fetch(`/tasks/${id}`, {
            method: 'DELETE'
        });
        await loadTasks(); // Reload to update
    } catch (error) {
        console.error('Error deleting task:', error);
    }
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

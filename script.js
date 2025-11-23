let tasks = [];

// Load tasks from localStorage when page loads
window.addEventListener('DOMContentLoaded', () => {
    const savedTasks = localStorage.getItem('kidsTasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        renderTasks();
    }
});

// Allow Enter key to add task
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('taskInput');
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});

function addTask() {
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();

    if (taskText === '') {
        alert('Please type something fun to do!');
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);
    saveTasks();
    renderTasks();
    input.value = '';
    input.focus();
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();

        // Check if all tasks are completed
        const allCompleted = tasks.length > 0 && tasks.every(t => t.completed);
        if (allCompleted) {
            showCelebration();
        }
    }
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <input type="checkbox" class="checkbox" ${task.completed ? 'checked' : ''}
                   onchange="toggleTask(${task.id})">
            <span class="task-text">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        `;

        taskList.appendChild(li);
    });

    updateStats();
}

function updateStats() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;

    document.getElementById('totalTasks').textContent = totalTasks;
    document.getElementById('completedTasks').textContent = completedTasks;
}

function saveTasks() {
    localStorage.setItem('kidsTasks', JSON.stringify(tasks));
}

function showCelebration() {
    const celebration = document.getElementById('celebration');
    celebration.classList.add('show');

    setTimeout(() => {
        celebration.classList.remove('show');
    }, 2000);
}

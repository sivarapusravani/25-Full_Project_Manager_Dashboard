let tasks = [];
let chart;

// Add Task
function addTask() {
  const input = document.getElementById("task-input");
  const task = input.value.trim();
  if (task) {
    tasks.push({ text: task, completed: false });
    input.value = "";
    renderTasks();
    updateAnalytics();
    updateChart();
  }
}

// Render Tasks
function renderTasks() {
  const list = document.getElementById("task-list");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span style="text-decoration:${task.completed ? 'line-through' : 'none'}">
        ${task.text}
      </span>
      <div>
        <button onclick="toggleTask(${index})">✔</button>
        <button onclick="deleteTask(${index})">✖</button>
      </div>
    `;
    list.appendChild(li);
  });
}

// Toggle Task Completion
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
  updateAnalytics();
  updateChart();
}

// Delete Task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
  updateAnalytics();
  updateChart();
}

// Analytics
function updateAnalytics() {
  document.getElementById("total-tasks").textContent = tasks.length;
  document.getElementById("completed-tasks").textContent =
    tasks.filter(t => t.completed).length;
}

// Chart.js
function updateChart() {
  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.length - completed;

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("taskChart"), {
    type: "doughnut",
    data: {
      labels: ["Completed", "Pending"],
      datasets: [{
        data: [completed, pending],
        backgroundColor: ["#4caf50", "#f44336"]
      }]
    }
  });
}

// Storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  alert("Tasks saved!");
}

function loadTasks() {
  const saved = localStorage.getItem("tasks");
  if (saved) {
    tasks = JSON.parse(saved);
    renderTasks();
    updateAnalytics();
    updateChart();
  }
}

// Initialize
window.onload = () => {
  loadTasks();
};
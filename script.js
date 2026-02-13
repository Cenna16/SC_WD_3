// ===== SELECT ELEMENTS =====
const input = document.getElementById("todo-input");
const addBtn = document.querySelector(".add-btn");
const todoList = document.getElementById("todo-list");
const dateEl = document.getElementById("current-date");
const dateInput = document.getElementById("todo-date");
const timeInput = document.getElementById("todo-time");

// ===== SET TODAY'S HEADER DATE =====
const options = { weekday: "long", month: "short", day: "numeric" };
dateEl.textContent = new Date().toLocaleDateString(undefined, options);

// ===== ADD TASK FUNCTION =====
function addTask() {
  const taskText = input.value.trim();
  const taskDate = dateInput.value;
  const taskTime = timeInput.value;

  if (taskText === "") return;

  // Remove empty state if present
  const emptyState = document.querySelector(".empty-state");
  if (emptyState) emptyState.remove();

  const li = document.createElement("li");
  li.className = "todo-item";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const contentDiv = document.createElement("div");
  contentDiv.style.flex = "1";

  // Task text
  const span = document.createElement("div");
  span.className = "todo-text";
  span.textContent = taskText;

  // Date & Time display
  const dateTimeDiv = document.createElement("div");
  dateTimeDiv.style.fontSize = "12px";
  dateTimeDiv.style.marginTop = "4px";
  dateTimeDiv.style.color = "#6f8fb3";

  let formattedDate = "";
  if (taskDate) {
    const dateObj = new Date(taskDate);
    formattedDate = dateObj.toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  dateTimeDiv.textContent =
    (formattedDate ? `📅 ${formattedDate}   ` : "") +
    (taskTime ? `⏰ ${taskTime}` : "");

  contentDiv.append(span, dateTimeDiv);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑";
  deleteBtn.setAttribute("aria-label", "Delete task");

  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed");
  });

  deleteBtn.addEventListener("click", () => {
    li.remove();

    if (todoList.querySelectorAll(".todo-item").length === 0) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "empty-state";
      emptyLi.textContent = "No tasks yet ✨";
      todoList.appendChild(emptyLi);
    }
  });

  li.append(checkbox, contentDiv, deleteBtn);
  todoList.appendChild(li);

  // Clear fields
  input.value = "";
  dateInput.value = "";
  timeInput.value = "";
  input.focus();
}

// ===== EVENTS =====
addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

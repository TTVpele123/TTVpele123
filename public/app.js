"use strict";

const listEl = document.getElementById("task-list");
const formEl = document.getElementById("new-task-form");
const inputEl = document.getElementById("new-task-input");
const countEl = document.getElementById("tasks-count");
const emptyEl = document.getElementById("empty-state");

async function api(path, options) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok && res.status !== 204) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}

function render(tasks) {
  listEl.innerHTML = "";
  for (const task of tasks) {
    const li = document.createElement("li");
    li.className = "task" + (task.done ? " task--done" : "");
    li.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task__checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => toggleTask(task));

    const title = document.createElement("span");
    title.className = "task__title";
    title.textContent = task.title;

    const del = document.createElement("button");
    del.className = "task__delete";
    del.setAttribute("aria-label", "Delete task");
    del.textContent = "\u2715";
    del.addEventListener("click", () => deleteTask(task));

    li.append(checkbox, title, del);
    listEl.appendChild(li);
  }

  const count = tasks.length;
  countEl.textContent = `${count} ${count === 1 ? "task" : "tasks"}`;
  emptyEl.classList.toggle("tasks__empty--hidden", count > 0);
}

async function refresh() {
  const tasks = await api("/api/tasks");
  render(tasks);
}

async function addTask(title) {
  await api("/api/tasks", {
    method: "POST",
    body: JSON.stringify({ title }),
  });
  await refresh();
}

async function toggleTask(task) {
  await api(`/api/tasks/${task.id}`, {
    method: "PATCH",
    body: JSON.stringify({ done: !task.done }),
  });
  await refresh();
}

async function deleteTask(task) {
  await api(`/api/tasks/${task.id}`, { method: "DELETE" });
  await refresh();
}

formEl.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = inputEl.value.trim();
  if (!title) return;
  inputEl.value = "";
  try {
    await addTask(title);
  } catch (err) {
    alert(err.message);
  }
  inputEl.focus();
});

refresh().catch((err) => {
  console.error("Failed to load tasks", err);
});

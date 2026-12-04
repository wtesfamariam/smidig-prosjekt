const today = new Date();

let currentMonth = today.getMonth();
let currentYear = today.getFullYear();
let selectedDay = today.getDate();

const months = [
  "Januar",
  "Februar",
  "Mars",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const calendarDays = document.getElementById("calendarDays");
const monthYear = document.getElementById("monthYear");
const selectedDate = document.getElementById("selectedDate");
const taskList = document.getElementById("taskList");

// Generate date key
function dateKey(year, month, day) {
  return `${year}-${month + 1}-${day}`;
}

// Example tasks
const tasks = {};

tasks[dateKey(currentYear, currentMonth, selectedDay)] = [
  "08:00 - Vedlikehold og inspeksjon",
  "12:00 - Oppfølging av arbeidsoppgaver",
];

const exampleDate = dateKey(currentYear, currentMonth, 15);

(tasks[exampleDate] ??= []).push("09:00 - Kontroll av utstyr");

// Generate calendar
function renderCalendar() {
  calendarDays.innerHTML = "";

  monthYear.textContent = `${months[currentMonth]} ${currentYear}`;

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  const offset = (firstDay + 6) % 7;

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Empty spaces
  for (let i = 0; i < offset; i++) {
    calendarDays.appendChild(document.createElement("div"));
  }

  // Create days
  for (let day = 1; day <= daysInMonth; day++) {
    const button = document.createElement("button");

    button.className = "day";
    button.textContent = day;

    button.setAttribute(
      "aria-label",
      `${day}. ${months[currentMonth]} ${currentYear}`,
    );

    // Mark today's date
    if (
      day === today.getDate() &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear()
    ) {
      button.classList.add("today");
      button.setAttribute("aria-current", "date");
    }

    // Mark selected date
    if (day === selectedDay) {
      button.classList.add("selected");
    }

    button.setAttribute("aria-pressed", day === selectedDay);

    // Mark dates with tasks
    const key = dateKey(currentYear, currentMonth, day);

    if (tasks[key]) {
      button.classList.add("has-task");
    }

    button.addEventListener("click", () => {
      selectedDay = day;
      renderCalendar();
      calendarDays.querySelector(".selected")?.focus();
    });

    calendarDays.appendChild(button);
  }

  displayTasks();
}

// Display daily tasks
function displayTasks() {
  selectedDate.textContent = `Oppgaver - ${selectedDay}. ${months[currentMonth]}`;

  taskList.innerHTML = "";

  const key = dateKey(currentYear, currentMonth, selectedDay);

  const dailyTasks = tasks[key] || [];

  if (dailyTasks.length === 0) {
    taskList.textContent = "Ingen planlagte oppgaver.";
    return;
  }

  dailyTasks.forEach((task) => {
    const item = document.createElement("div");

    item.className = "task-item";
    item.textContent = task;

    taskList.appendChild(item);
  });
}

// Change month
function changeMonth(direction) {
  const date = new Date(currentYear, currentMonth + direction, 1);

  currentMonth = date.getMonth();
  currentYear = date.getFullYear();
  selectedDay = 1;

  renderCalendar();
}

document
  .getElementById("prevMonth")
  .addEventListener("click", () => changeMonth(-1));

document
  .getElementById("nextMonth")
  .addEventListener("click", () => changeMonth(1));

// Return to today
document.getElementById("todayButton").addEventListener("click", () => {
  currentMonth = today.getMonth();
  currentYear = today.getFullYear();
  selectedDay = today.getDate();

  renderCalendar();
});

renderCalendar();

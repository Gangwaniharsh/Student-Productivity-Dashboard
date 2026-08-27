const totaltask = document.querySelector(".total-task span");
const completed = document.querySelector(".completed span");
const pending = document.querySelector(".pending span");
const hours = document.querySelector(".study-hours span");

const form = document.querySelector("form");
const tasktitle = document.getElementById("task-title");
const subject = document.getElementById("subject");
const studyhours = document.getElementById("study-hours");

const tasklist = document.querySelector(".ul");

let tasks = [];
const uniqueSubjects = new Set();
const studyHoursMap = new Map();

const handleAddTask = (event) => {
  event.preventDefault();
  const rawtitle = tasktitle.value;
  const rawsub = subject.value;
  const rawstuh = studyhours.value;
};

form.addEventListener("submit", handleAddTask);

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

const render = () => {
  tasklist.innerHTML = "";
  tasks.forEach(({ id, title, subject, hours, isCompleted, details }) => {
    const li = document.createElement("li");
    const noteText = details?.notes ?? "No extra notes";

    li.innerHTML = `
    <div>
        <strong style="${isCompleted ? "text - decoration : line - through;" : " "}">${title}</strong>
        <span>[${subject}]</span> - ${hours} hrs
        <br><small><i>{noteText}</i></small>
    </div>
    <div>
      <button onClick="toggleTask(${id})">${isCompleted ? "Undo" : "Completed"}</button>
      <button onClick="deleteTask(${id})">Delete</button>
    </div>
    `;

    tasklist.appendChild(li);
  });
};
const handleAddTask = (event) => {
  event.preventDefault();
  const rawtitle = tasktitle.value?.trim();
  const rawsub = subject.value?.trim();
  const rawstuh = Number(studyhours.value?.trim());

  if (!rawtitle || !rawsub || rawstuh <= 0 || isNaN(rawstuh)) {
    alert("Please fill all fields with valid information!");
    return;
  }

  console.log("Validated Data: ", { rawtitle, rawsub, rawstuh });
  const newTask = {
    id: Date.now(),
    title: rawtitle,
    subject: rawsub,
    hours: rawstuh,
    isCompleted: false,
    details: { notes: "Standard Study Task" },
  };

  tasks.push(newTask);
  uniqueSubjects.add(rawsub);

  const currenthours = studyHoursMap.get(rawsub) || 0;
  studyHoursMap.set(rawsub, currenthours + rawstuh);

  tasktitle.value = "";
  subject.value = "";
  studyhours.value = "";

  console.log("Current Task Array", tasks);
  console.log("Current set", uniqueSubjects);
  console.log("Current Map", studyHoursMap);
  render();
};

form.addEventListener("submit", handleAddTask);

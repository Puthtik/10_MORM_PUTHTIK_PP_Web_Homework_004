const addBtn = document.getElementById("btnAdd");
const popup = document.getElementById("popupForm");
const closePopup = document.getElementById("closePopup");
const saveTask = document.getElementById("saveTask");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const priorityBtns = document.querySelectorAll(".priorityBtn");
const statusBtns = document.querySelectorAll(".statusBtn");

let selectedPriority = "";
let selectedStatus = "";
let editTask = null;

function getPriorityColor(priority) {
  if (priority === "High") return "text-red-500";
  if (priority === "Medium") return "text-yellow-500";
  if (priority === "Low") return "text-green-500";
  return "";
}

addBtn.onclick = () => {
  popup.classList.remove("hidden");
};

closePopup.onclick = () => {
  popup.classList.add("hidden");
  clearForm();
};

// add priority
priorityBtns.forEach((btn) => {
  btn.onclick = (e) => {
    e.preventDefault();
    selectedPriority = btn.innerText;

    priorityBtns.forEach((b) => b.classList.remove("bg-gray-300"));
    btn.classList.add("bg-gray-300");
  };
});

//add status
statusBtns.forEach((btn) => {
  btn.onclick = (e) => {
    e.preventDefault();
    selectedStatus = btn.innerText;

    statusBtns.forEach((b) => b.classList.remove("bg-cyan-400", "text-white"));
    btn.classList.add("bg-cyan-400");
    btn.classList.add("text-white");
  };
});

//save
saveTask.onclick = () => {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter task name");
    return;
  }

  if (selectedPriority === "") selectedPriority = "Medium";
  if (selectedStatus === "") selectedStatus = "To Do";

  if (editTask) {
    editTask.querySelector(".taskName").textContent = taskText;
    const priorityElement = editTask.querySelector(".taskPriority");
    priorityElement.textContent = selectedPriority;
    priorityElement.className =
      "text-xl font-bold taskPriority " + getPriorityColor(selectedPriority);
    editTask.querySelector(".taskStatus").textContent = selectedStatus;
    editTask = null;
  } else {
    const taskDiv = document.createElement("div");
    taskDiv.className =
      "taskItem w-full h-20 bg-white rounded-3xl shadow-xl flex justify-between items-center px-10";
    taskDiv.innerHTML = `
      <p class="w-3/12 text-xl font-bold taskName">${taskText}</p>
      <p class="text-xl font-bold taskPriority ${getPriorityColor(
        selectedPriority
      )}">
        ${selectedPriority}
      </p>
      <p class="text-xl font-bold taskStatus">${selectedStatus}</p>
      <div class="flex gap-2">
        <button class="editBtn text-blue-500 text-lg px-3 py-1 rounded-xl">
          <i class="fa-regular fa-pen-to-square"></i>
        </button>
        <button class="deleteBtn text-red-500 text-lg px-3 py-1 rounded-xl">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
    taskList.appendChild(taskDiv);
  }

  popup.classList.add("hidden");
  clearForm();
};

//delete element
const deletePopup = document.getElementById("deletePopup");
const confirmDelete = document.getElementById("confirmDelete");
const cancelDelete = document.getElementById("cancelDelete");

let taskToDelete = null;

//update element
const updatePopup = document.getElementById("updatePopup");
const closeUpdatePopup = document.getElementById("closeUpdatePopup");
const updateTaskBtn = document.getElementById("updateTask");
const cancelUpdate = document.getElementById("cancelUpdate");
const updatePriorityBtns = document.querySelectorAll(".updatePriorityBtn");
const updateStatusBtns = document.querySelectorAll(".statusBtn"); // reuse buttons

let taskToUpdate = null;
let selectedUpdatePriority = "";
let selectedUpdateStatus = "";

//open update
function openUpdatePopup(task) {
  taskToUpdate = task;

  const currentName = task.querySelector(".taskName").textContent;
  const currentPriority = task.querySelector(".taskPriority").textContent;
  const currentStatus = task.querySelector(".taskStatus").textContent;

  selectedUpdatePriority = currentPriority;
  selectedUpdateStatus = currentStatus;

  const existingInput = updatePopup.querySelector("#updateTaskInput");
  if (existingInput) existingInput.remove();

  const inputEl = document.createElement("input");
  inputEl.id = "updateTaskInput";
  inputEl.type = "text";
  inputEl.value = currentName;
  inputEl.className =
    "w-full border-2 border-cyan-400 rounded-xl p-3 mt-2 mb-6 outline-none";
  updatePopup.querySelector("h2").insertAdjacentElement("afterend", inputEl);

  updatePriorityBtns.forEach((btn) => {
    btn.classList.remove("bg-gray-200");
    if (btn.innerText === currentPriority) btn.classList.add("bg-gray-200");
  });

  updateStatusBtns.forEach((btn) => {
    btn.classList.remove("bg-cyan-400", "text-white");
    if (btn.innerText === currentStatus) {
      btn.classList.add("bg-cyan-400");
      btn.classList.add("text-white");
    }
  });

  updatePopup.classList.remove("hidden");
}

//close update
closeUpdatePopup.onclick = cancelUpdate.onclick = () => {
  updatePopup.classList.add("hidden");
  taskToUpdate = null;
};

//priority update
updatePriorityBtns.forEach((btn) => {
  btn.onclick = () => {
    selectedUpdatePriority = btn.innerText;
    updatePriorityBtns.forEach((b) => b.classList.remove("bg-gray-200"));
    btn.classList.add("bg-gray-200");
  };
});

//status update
updateStatusBtns.forEach((btn) => {
  btn.onclick = () => {
    selectedUpdateStatus = btn.innerText;
    updateStatusBtns.forEach((b) =>
      b.classList.remove("bg-cyan-400", "text-white")
    );
    btn.classList.add("bg-cyan-400");
    btn.classList.add("text-white");
  };
});

//task button update
updateTaskBtn.onclick = () => {
  if (!taskToUpdate) return;

  const nameInput = document.getElementById("updateTaskInput").value.trim();
  if (nameInput !== "")
    taskToUpdate.querySelector(".taskName").textContent = nameInput;

  const priorityEl = taskToUpdate.querySelector(".taskPriority");
  priorityEl.textContent = selectedUpdatePriority;
  priorityEl.className =
    "text-xl font-bold taskPriority " +
    getPriorityColor(selectedUpdatePriority);

  taskToUpdate.querySelector(".taskStatus").textContent = selectedUpdateStatus;

  updatePopup.classList.add("hidden");
  taskToUpdate = null;
};

//edit and delete
taskList.addEventListener("click", function (e) {
  const task = e.target.closest(".taskItem");
  if (!task) return;

  if (e.target.closest(".deleteBtn")) {
    taskToDelete = task;
    deletePopup.classList.remove("hidden");
  }

  if (e.target.closest(".editBtn")) {
    openUpdatePopup(task);
  }
});

//confirm delete
confirmDelete.onclick = () => {
  if (taskToDelete) {
    taskToDelete.remove();
    taskToDelete = null;
  }
  deletePopup.classList.add("hidden");
};

//cancel delete
cancelDelete.onclick = () => {
  taskToDelete = null;
  deletePopup.classList.add("hidden");
};

//clear form
function clearForm() {
  taskInput.value = "";
  selectedPriority = "";
  selectedStatus = "";
  priorityBtns.forEach((btn) => btn.classList.remove("bg-gray-200"));
  statusBtns.forEach((btn) =>
    btn.classList.remove("bg-cyan-400", "text-white")
  );
}

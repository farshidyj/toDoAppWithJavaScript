const taskInput = document.querySelector("#task-input");
const dateInput = document.querySelector("#date-input");
const addButton = document.querySelector("#add-button");
const alertMessage = document.querySelector("#alert-message");
const tbody = document.querySelector("tbody");
const deleteAllButton = document.querySelector(".delete-all");
const editButton = document.querySelector("#edit-button")


let todos = JSON.parse(localStorage.getItem("todos")) || [];
// console.log(todos);

const ShowMessage = (message, type) => {
  alertMessage.innerText = "";

  const alert = document.createElement("p");
  alert.innerText = message;
  alert.classList.add("alert");
  alert.classList.add(`alert-${type}`);

  alertMessage.append(alert);

  // console.log(alertMessage);

  setTimeout(() => {
    alert.style.display = "none";
  }, 2000);
};

const genrateId = () => {
  let id = Math.round(Math.random() * Math.random() * Math.pow(10, 15)).toString();
  let isIdExist = todos.some((todo) => todo.id === id);
  if (isIdExist) {
    genrateId().toString();
  }
  return id;
};

const saveToLocalStorage = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const showTodos = () => {
  tbody.innerHTML = "";
  if (!todos.length) {
    
    tbody.innerHTML = "<tr ><td colspan=4>No Task Found!</td></tr>";
  }

  todos.forEach((todo) => {
    tbody.innerHTML += `
    <tr >
        <td >${todo.task}</td>
        <td >${todo.date || "No Date"}</td>
        <td >${todo.completed ? "Done" : "Pending"}</td>
        <td class= "table-buttons">
            <button onclick="editHandler('${todo.id}')">Edit</button>
            <button id="doButton" onclick="doHandler('${todo.id}')">${todo.completed ? "UnDo" : "Do" }</button>
            <button onclick="deleteHandler('${todo.id}')">Delete</button>
        </td>
  
  </tr>`;
  });
};

const AddButtonHandler = () => {
  taskInputValue = taskInput.value;
  dateInputValue = dateInput.value;

  if (taskInputValue) {
    const todo = {
      id: genrateId(),
      task: taskInputValue,
      date: dateInputValue,
      completed: false,
    };
    todos.push(todo);
    saveToLocalStorage();
    taskInput.value = "";
    dateInput.value = "";

    ShowMessage("Task added successfully", "success");

    console.log(todos);
  } else {
    ShowMessage("Please enter a task", "error");
  }

  showTodos();
};


const deleteAllHandler=() => {
  
    if (todos.length) {
      todos = [];
      saveToLocalStorage();
      ShowMessage("All tasks deleted successfully", "success");
  
    }
  
    else {
      ShowMessage("No task found to delete", "error");
    }

    showTodos();
  }




const editedTodo=[];

  const editHandler = (id) => {

    todos.forEach ( (todo)=> {

      

        if (todo.id === id) {

          taskInput.value = todo.task;
          dateInput.value = todo.date;
          addButton.style.display="none";
          editButton.style.display="inline-block";
          editButton.dataset.id=id;

        }
      } )

    };

    const mainEditButtonHandler = (event) => {

      const id = event.target.dataset.id;
      const todo = todos.find((todo)=>todo.id === id);
      
      todo.task = taskInput.value;
      todo.date = dateInput.value;

      saveToLocalStorage();
      showTodos();
      
      editButton.style.display="none";
      addButton.style.display="inline-block";
      
      taskInput.value = "";
      dateInput.value = "";

          
    }
    
  const doHandler = (id)=>{

    const newTodos = todos.map((todo)=> {
      if (id === todo.id) {
        return {
          id: todo.id,
          task: todo.task,
          date: todo.date,
          completed:!todo.completed
        }
      }
        else {

          return todo;
        } 
    });
      todos = newTodos;
      saveToLocalStorage();
      showTodos();
      ShowMessage("the selected todo successfully updated","success");

  };

  const deleteHandler = (id)=>{
  
    const newTodos = todos.filter((todo)=> todo.id !== id);
    todos = newTodos;
    saveToLocalStorage();
    showTodos();
    ShowMessage("the selected todo successfully deleted","success");
  };



window.addEventListener("load", showTodos);
addButton.addEventListener("click", AddButtonHandler);
editButton.addEventListener("click", mainEditButtonHandler)
deleteAllButton.addEventListener("click", deleteAllHandler);
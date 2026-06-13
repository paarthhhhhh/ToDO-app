const todoList = [];

renderTodoList();

function renderTodoList() {
  let todoListHTML = "";

  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    //const name = todoObject.name;
    //const dueDate = todoObject.dueDate;
    const { name, dueDate } = todoObject; //can write it like this
    const html = `<div>${name}</div>
                <div>${dueDate}</div>
                <button onclick = "todoList.splice(${i}, 1);
        renderTodoList();" class = "delete-todo-button">Delete</button>`;
    todoListHTML += html;
  }
  document.querySelector(".js-todo-list").innerHTML = todoListHTML;
}
function addTodo() {
  const inputElement = document.querySelector(".js-name-input");
  const name = inputElement.value;

  const dateInputElement = document.querySelector(".js-due-date-input");
  const dueDate = dateInputElement.value;

  todoList.push({            //this is a object now
    name: name,
    dueDate: dueDate,
  });

  inputElement.value = ""; //add karne ke baad input button ko empty kardeta hai
  renderTodoList();
}

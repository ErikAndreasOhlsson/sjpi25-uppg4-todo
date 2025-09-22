// Javascript for todo-list


const completedElement = document.querySelector("#completedElement");
const inputTodo = document.querySelector("#inputTodo");
const addTodoBtn = document.querySelector("#addTodoBtn");
const infoTextElement = document.querySelector("small");
const todoList = document.querySelector("#todoList");
let todoText = "";
let completed = 0;
const allTheTodos = [];

addTodoBtn.addEventListener("click",  addTodo);

function changeStatus(todoText, completedStatus){

let findIndex = allTheTodos.map(t => t.name).indexOf(todoText);
allTheTodos[findIndex].completed = completedStatus;

};

function addTodo(){
// things that will happen when clicking button
infoTextElement.textContent = "";
todoText = inputTodo.value;

// avoid empty todos
if(todoText.length == 0){
  infoTextElement.textContent = "Du måste skriva något!";
  return;
}

// add the todo to the todo-array
const todoObject = {name: todoText, completed: false};
allTheTodos.push(todoObject);

const item = document.createElement('li');
todoList.appendChild(item);

// Add todo text as a span on the li
const itemText = document.createElement('span');
itemText.innerText = todoText;

// add eventlistener to span with text
itemText.addEventListener("click",
    function(){
        if(itemText.classList.contains('completed'))
        {
            itemText.setAttribute('class', "");
            completed--;
            completedElement.textContent = "Du har " + completed + " som är klara."
            changeStatus(itemText.innerText, false);
        }
            
        else
        {
            itemText.setAttribute("class", "completed");
            completed++;
            completedElement.textContent = "Du har " + completed + " som är klara."
            changeStatus(itemText.innerText, true);

        }
        
    }
)

item.appendChild(itemText);

// Add trashcan as a span on the li
const trashcan = document.createElement('span');
trashcan.innerHTML = "&#128465;";
trashcan.classList.add("trashcan");

trashcan.addEventListener("click", function(){
    item.remove();
    let removeText = item.firstChild.textContent;
    let indexToRemove = allTheTodos.map(t => t.name).indexOf(removeText);
    allTheTodos.splice(indexToRemove, 1);
})

item.appendChild(trashcan);


// as last thing: empty input
inputTodo.value = "";
}
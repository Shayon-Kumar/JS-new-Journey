let toDoList = [];

function addToDo() {
  const toDoInput = document.querySelector('.toDoInput').value;
  const dueDate = document.querySelector('.dueDate').value;
  let toDoData = {
    toDoInput: toDoInput,
    dueDate: dueDate,
  };
  toDoList.push(toDoData);
  console.log(toDoList);
}

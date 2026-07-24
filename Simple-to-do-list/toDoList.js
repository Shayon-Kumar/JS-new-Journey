let toDoList = JSON.parse(localStorage.getItem('toDoList')) || [];
function renderToDo() {
  let html = '';
  const toDoData = document.querySelector('.toDoData');
  for (let i = 0; i < toDoList.length; i++) {
    let toDo = toDoList[i];
    html += `
    <p>${toDo.toDoInput}</p>
    <p>${toDo.dueDate}</p>
    <button onclick="
    toDoList.splice(${i},1);
    localStorage.setItem('toDoList', JSON.stringify(toDoList));
    renderToDo();
    ">Delete</button>
    `;
  }
  toDoData.innerHTML = html;
}
function addToDo() {
  const toDoInput = document.querySelector('.toDoInput').value;
  const dueDate = document.querySelector('.dueDate').value;
  let toDoData = {
    toDoInput,
    dueDate,
  };
  toDoList.push(toDoData);

  localStorage.setItem('toDoList', JSON.stringify(toDoList));
  renderToDo();
  document.querySelector('.toDoInput').value = '';
  document.querySelector('.dueDate').value = '';
}
renderToDo();

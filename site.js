const hours = new Date().getHours();
const isMorning = hours >= 4 && hours < 12;
const isAfternoon = hours >= 12 && hours < 17;
const isEvening = hours >= 17 || hours < 4;
const welcome = document.getElementById("welcome");

if (isMorning) {
  welcome.textContent = "Good morning! Welcome! Stay a while!";
} else if (isAfternoon) {
  welcome.textContent = "Good afternoon! Welcome! Stay a while!";
} else if (isEvening) {
  welcome.textContent = "Good evening! Welcome! Stay a while!";
}

localStorage.setItem("It's a secret to everybody.", "Message Recieved!!!!")

const photos = [
  { url: "profile.JPG", alt: "Photo of me" },
  { url: "2C3FDADB-9960-4A5B-86E6-9056234C1A54.jpeg", alt: "Photo of Baby me" },
  { url: "AMR%20PFP.jpg", alt: "Photo of me making a song" }
];
photos.forEach(({ url }) => {
  const image = new Image();
  image.src = url;
});

const images = document.querySelectorAll("#carousel img");
let currentImage = 0;

const showImages = () => {
  images.forEach((image, index) => {
    const photo = photos[(index + currentImage + photos.length) % photos.length];
    image.src = photo.url;
    image.alt = photo.alt;
  });
};

document.getElementById("prev").addEventListener("click", () => {
  currentImage = (currentImage - 1 + photos.length) % photos.length;
  showImages();
});

document.getElementById("next").addEventListener("click", () => {
  currentImage = (currentImage + 1) % photos.length;
  showImages();
});

showImages();
setInterval(() => {
  currentImage = (currentImage + 1) % photos.length;
  showImages();
}, 5000);


// To-do list
const todos = JSON.parse(localStorage.getItem('todo-list')) || [];
const todoList = document.querySelector('.todo-list');
const todoInput = document.getElementById('new-todo');

const renderTodos = () => {
  todoList.innerHTML = '';
  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.textContent = todo.text;
    todoList.append(li);
  });
};

document.getElementById('add-todo').addEventListener('click', () => {
  const text = todoInput.value.trim();
  if (!text) return;
  todos.push({ text, completed: false });
  localStorage.setItem('todo-list', JSON.stringify(todos));
  todoInput.value = '';
  renderTodos();
});

renderTodos();

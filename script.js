const list = document.getElementById("list"); // assume list has id="list"
let count = 1;

// Function to add list items
function addItems(num) {
  for (let i = 0; i < num; i++) {
    const li = document.createElement("li");
    li.textContent = `Item ${count++}`;
    list.appendChild(li);
  }
}

// Add 10 items by default
addItems(10);

// Detect when user scrolls to bottom
window.addEventListener("scroll", () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
    addItems(2);
  }
});

let currentPage = 1;
const totalPages = 3;

// yeh dummy data hai (fruits list)
const fruits = [
  "Apple", "Banana", "Cherry", "Mango", "Orange", "Papaya",
  "Grapes", "Kiwi", "Strawberry", "Guava", "Pineapple", "Watermelon",
  "Lemon", "Pear", "Litchi", "Fig", "Plum", "Blueberry"
];

// har page par kitne fruits dikhane hain
const itemsPerPage = 6;

function showPage(page) {
  currentPage = page;
  renderContent();
}

function renderContent() {
  const contentDiv = document.getElementById("content");
  contentDiv.innerHTML = "";

  let start = (currentPage - 1) * itemsPerPage;
  let end = start + itemsPerPage;

  const pageItems = fruits.slice(start, end);
  
  pageItems.forEach(item => {
    const p = document.createElement("p");
    p.textContent = item;
    contentDiv.appendChild(p);
  });
}

function nextbtn() {
  if (currentPage < totalPages) {
    currentPage++;
    renderContent();
  }
}

function backbtn() {
  if (currentPage > 1) {
    currentPage--;
    renderContent();
  }
}

// load first page initially
renderContent();
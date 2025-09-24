const newBook = document.querySelector("#new-book");
const inputContainer = document.querySelector("#input-container");

// Array to store books
const myLibrary = [];

// Constructor function for new books
function Book(title, author) {
    this.title = title;
    this.author = author;
}

// Add new books to array
function addBookToLibrary() {
    
}

newBook.addEventListener("click", () => {
    const title = document.createElement("input");
    const author = document.createElement("input");

    title.setAttribute("type", "input");
    author.setAttribute("type", "input");

    inputContainer.appendChild(title);
    inputContainer.appendChild(author);
});
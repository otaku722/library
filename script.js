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
    inputContainer.innerHTML = "";

    const titleLabel = document.createElement("label");
    titleLabel.setAttribute("for", "title");
    titleLabel.innerText = "Title";

    const authorLabel = document.createElement("label");
    authorLabel.setAttribute("for", "author");
    authorLabel.innerText = "Author";

    const title = document.createElement("input");
    title.setAttribute("id", "title");
    title.setAttribute("type", "input");

    const author = document.createElement("input");
    author.setAttribute("id", "author");
    author.setAttribute("type", "input");

    const addBook = document.createElement("button");
    addBook.setAttribute("id", "add-book");
    addBook.setAttribute("type", "button");
    addBook.innerText = "Add Book";

    inputContainer.appendChild(titleLabel);
    inputContainer.appendChild(title);
    inputContainer.appendChild(authorLabel);
    inputContainer.appendChild(author);
    inputContainer.appendChild(addBook);
});
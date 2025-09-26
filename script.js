const newBook = document.querySelector("#new-book");
const inputContainer = document.querySelector("#input-container");
const booksTable = document.querySelector("#books-table");
const booksTableBody = document.querySelector("#books-table tbody");
const displayTable = document.querySelector("#display-table");

// Array to store books
let myLibrary = [];

// Constructor function for new books
function Book(title, author) {
    this.title = title;
    this.author = author;
    this.id = crypto.randomUUID();

    addBookToLibrary(this);
}

// Add new books to array
function addBookToLibrary(book) {
    myLibrary.push(book);
}

// If new book button clicked
newBook.addEventListener("click", () => {
    inputContainer.innerHTML = "";

    // Create title input label
    const titleLabel = document.createElement("label");
    titleLabel.setAttribute("for", "title");
    titleLabel.innerText = "Title";

    // Create author input label
    const authorLabel = document.createElement("label");
    authorLabel.setAttribute("for", "author");
    authorLabel.innerText = "Author";

    // Create title input box
    const title = document.createElement("input");
    title.setAttribute("id", "title");

    // Create author input box
    const author = document.createElement("input");
    author.setAttribute("id", "author");

    // Create add book button
    const addBook = document.createElement("button");
    addBook.setAttribute("id", "add-book");
    addBook.setAttribute("type", "button");
    addBook.innerText = "Add Book";

    // Add all created elements to the DOM
    inputContainer.appendChild(titleLabel);
    inputContainer.appendChild(title);
    inputContainer.appendChild(authorLabel);
    inputContainer.appendChild(author);
    inputContainer.appendChild(addBook);

    addBook.addEventListener("click", () => {
        const title = document.querySelector("#title");
        const author = document.querySelector("#author");
        if (/^(?! +$).+/.test(title.value) && /^(?! +$).+/.test(author.value)) {

            // If new book is clicked, clear input fields
            new Book(title.value, author.value);
            inputContainer.innerHTML = "";

            // If at least one book is added, create a display table button
            displayTable.innerHTML = "";
            const displayTableButton = document.createElement("button");
            displayTableButton.setAttribute("type", "button");
            displayTableButton.innerText = "Display Table";
            displayTable.appendChild(displayTableButton);

            displayTableButton.addEventListener("click", () => {

                // If display table button is clicked, display table
                booksTable.style.display = "table";
                booksTableBody.innerHTML = "";

                // Create variables storing book data for each book
                myLibrary.forEach(function(libraryBook) {
                    let book = document.createElement("tr");
                    let title = document.createElement("td");
                    let author = document.createElement("td");
                    let read = document.createElement("td");
                    let readCheckbox = document.createElement("input");
                    let trash = document.createElement("td");
                    let trashIcon = document.createElement("img");

                    // Set attributes for elements
                    read.setAttribute("class", "read");
                    read.appendChild(readCheckbox);
                    readCheckbox.setAttribute("type", "checkbox");
                    trashIcon.setAttribute("src", "images/trash.svg");
                    trash.classList.add("trash-container");
                    trash.appendChild(trashIcon);
                    title.innerText = libraryBook.title;
                    author.innerText = libraryBook.author;

                    // Append td elements to this tr
                    book.appendChild(title);
                    book.appendChild(author);
                    book.appendChild(read);
                    book.appendChild(trash);

                    // Append tr to the table
                    booksTableBody.appendChild(book);

                    trashIcon.addEventListener("click", () =>
                    {
                        booksTableBody.removeChild(book);
                        myLibrary = myLibrary.filter(book => book.id !== libraryBook.id);
                    });
                });
            });
        }
    });
});
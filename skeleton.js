// All of your book objects are going to be stored in an array, so you’ll need a constructor for books.
// Then, add a separate function to the script (not inside the constructor) that can take some arguments, 
// create a book from those arguments, and store the new book object into an array. 
// Also, all of your book objects should have a unique id, which can be generated using crypto.randomUUID(). 
// This ensures each book has a unique and stable identifier, preventing issues when books are removed or rearranged. 
// Your code should look something like this (we’re showing only a basic skeleton without function parameters):

const adder=document.querySelector("#adder");
let library=[];
const bookContainer=document.querySelector('#books_container');

adder.addEventListener("click",()=>{
    const title=prompt("Enter something");
    const author=prompt("Enter something");
    const pages=prompt("Enter something");
    createBook(title,author,pages)
});


function Book(title, author, pages, read = false) { 
    this.id = crypto.randomUUID();
    this.title = title;    
    this.author = author;  
    this.pages = pages;
    this.read = read;
}

function createBook(title, author, pages, read = false) {
    const book=new Book(title, author, pages);
    library.push(book);
    displayBook(book);
}

function displayBook(book){
    const bookDiv=document.createElement("div");
    const titlePara=document.createElement("p");
    titlePara.innerHTML = `<strong>Title:</strong> ${book.title}`;
    const authorPara=document.createElement("p");
    authorPara.innerHTML = `<strong>Author:</strong> ${book.author}`;
    const pagesPara=document.createElement("p");
    pagesPara.innerHTML = `<strong>Pages:</strong> ${book.pages}`;
    const readButton=document.createElement("button");
    readButton.textContent=book.read ? "Read":"Unread";
    readButton.style.backgroundColor = book.read ? "green" : "red";

    readButton.addEventListener("click",()=>{
        book.read=!book.read;
        readButton.textContent=book.read ? "Read":"Unread";
        readButton.style.backgroundColor = book.read ? "green" : "red";
    })

    bookDiv.append(
        titlePara,authorPara,pagesPara,readButton
    );

    bookContainer.appendChild(bookDiv);
}
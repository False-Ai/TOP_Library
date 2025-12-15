const adder=document.querySelector("#adder");
let library=[];
const bookContainer=document.querySelector('#books_container');
const titleInput = document.querySelector(".title_input");
const authorInput = document.querySelector(".author_input");
const pagesInput = document.querySelector(".pages_input");
const form=document.querySelector("#book-form");

function saveLibrary(){
    localStorage.setItem("library",JSON.stringify(library));
}

function loadLibrary(){
    const storedLibrary=localStorage.getItem("library");

    if (!storedLibrary) return;
    library=JSON.parse(storedLibrary);
    library.forEach(book => {
        displayBook(book);
    });
}

form.addEventListener("submit",(e)=>{
    e.preventDefault();

    const title=titleInput.value.trim();
    const author=authorInput.value.trim();
    const pages=pagesInput.value.trim();

    createBook(title,author,pages);

    form.reset();
})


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
    saveLibrary();
    displayBook(book);
}

function displayBook(book){
    const bookDiv=document.createElement("div");
    bookDiv.classList.add("project");
    bookDiv.dataset.id=book.id;
    const deleteButton=document.createElement("button");
    deleteButton.textContent="Delete";
    deleteButton.style.backgroundColor="red";
    deleteButton.style.color="white";

    const titlePara=document.createElement("p");
    titlePara.innerHTML = `<strong>Title:</strong> ${book.title}`;
    const authorPara=document.createElement("p");
    authorPara.innerHTML = `<strong>Author:</strong> ${book.author}`;
    const pagesPara=document.createElement("p");
    pagesPara.innerHTML = `<strong>Pages:</strong> ${book.pages}`;
    const readButton=document.createElement("button");
    readButton.classList.add("Read");
    readButton.textContent=book.read ? "Read":"Unread";
    readButton.style.color = book.read ? "green" : "red";

    readButton.addEventListener("click",()=>{
        book.read=!book.read;
        readButton.textContent=book.read ? "Read":"Unread";
        readButton.style.color = book.read ? "green" : "red";
        saveLibrary();
    })

    deleteButton.addEventListener("click",()=>{
    library=library.filter(b=>b.id!==book.id);
    bookDiv.remove();
    saveLibrary();
    });

    bookDiv.append(
        titlePara,authorPara,pagesPara,readButton,deleteButton
    );

    bookContainer.appendChild(bookDiv);
}

loadLibrary();
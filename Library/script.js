class Book{
    constructor(title, author, year){
        this.title = title;
        this.author = author;
        this.year = year;

        this.available = true;
    }
}
class Library {
   constructor() {
        this.books = [];
    }

    addBook(book) {
        this.books.push(book);
    }

    borrowBook(title) {
        let book = this.books.find(book => book.title === title);

        if (book && book.available) {
            book.available = false;
        }
    }
    returnBook(title) {
        let book = this.books.find(book => book.title === title);

        if (book) {
            book.available = true;
        }
    }
    getAvailableBooks() {
        return this.books.filter(book => book.available);
    }
}

    const library = new Library();

library.addBook(new Book("The Great Gatsby", "F. Scott Fitzgerald", 1925));
library.addBook(new Book("JavaScript: The Good Parts", "Douglas Crockford", 2008));
library.addBook(new Book("The last thing he told me", "Laura Dave", 2021));
library.addBook(new Book("The Midnight Library", "Matt Haig", 2020));
library.addBook(new Book("The Alchemist", "Paulo Coelho", 1988));

library.borrowBook("The Great Gatsby");

function showAvailableBooks() {
    let output = document.getElementById("output");
    let books = library.getAvailableBooks();
    output.innerHTML = "<h2>Available Books:</h2>";
    books.forEach(book => {
        output.innerHTML += `<p><strong>${book.title}</strong><br> by ${book.author} (${book.year})</p>`;
    });
}
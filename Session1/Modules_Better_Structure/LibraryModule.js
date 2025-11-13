import { Book } from './BookModule.js'
export class Library{
    constructor(){
        this.books = []; //math,English,Urdu
    }
    addBook(book){
        this.books.push(book);
    }

    listBooks(){
        this.books.forEach(book => {
            book.displayDetails();
        });
    }
}
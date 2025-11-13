import {Book} from './BookModule.js'
import {Library} from './LibraryModule.js'

 const lib = new Library();
 const book1 =new Book("1984","George Orwell","Dystopian");
 const book2 =new Book("The Lord of the Rings","J.R.R Tolkien","Fantasy"); //title,autor,genre

//  book1.displayDetails();

lib.addBook(book1);
lib.addBook(book2);
lib.listBooks();
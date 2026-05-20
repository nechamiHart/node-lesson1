const book=require ('./library.js')

class bookService{
    arrBook;

    constructor(){
        this.arrBook=[];
    }
} 

class userService{
    arrUsers;

    constructor(){
        this.arrUsers=[];
    }
} 

const findBook =(id) => {
        return this.arrBook.find(book => book.id == id)
    }

const printAllBooks = () => console.log(this.arrBook)

const addBook =(book)=> this.arrBook.push(book)

const deleteBook=(id)=>{
    this.arrBook = this.arrBook.filter(book => book.id !== id);
}

const updateBook= (id,book)=>{
    const currentBook=findBook(id)
    
    if(currentBook){
    if(book.name)  currentBook.name=book.name
    if(book.category)  currentBook.category=book.category
    if(book.borrow)  currentBook.borrow=book.borrow
    }
}

const findUser =(id) => {
        return this.arrUsers.find(user => user.id == id)
    }

const printAllUser = () => console.log(this.arrUsers)

const addUser =(user)=> this.arrUsers.push(user)

const deleteUser=(id)=>{
    this.arrUsers = this.arrUsers.filter(user => user.id !== id);
}


module.exports = {
    serviceBook:bookService,
    serviceUser:userService,
    findBook,
    printAllBooks, 
    addBook,
    deleteBook,
    updateBook,
    findUser,
    printAllUser,
    addUser,
    deleteUser,
};
    
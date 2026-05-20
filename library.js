class Book{
    id;
    name;
    category;
    borrow;


     constructor(id, name, category) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.borrow = false;
     }
     
}
module.exports = Book;
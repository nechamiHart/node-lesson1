const {serviceBook,serviceUser,findBook,findUser} = require('./service.js');


console.log(serviceBook);
console.log(serviceUser);

const [, , ...args]=process.argv;
const bookId=+args[0];
const userId=+args[1];
console.log(bookId,userId);

const currentBook=findBook(bookId);
const currentUser=findUser(userId);

const kind=(book,user)=>{
    return book.category==user.kind
}

const isBorrow=(book)=>{
    return book.borrow
}

const haveBorrowBook=(user)=>{
    return user.lend
}

if(!currentBook){
    console.log(`שגיאה: לא נמצא ספר עם קוד ${bookId}`);    
}
else if(!currentUser){
    console.log(`שגיאה: לא נמצא משתמש עם קוד ${userId}`);
}
else {
    if (!kind(currentBook,currentUser)){
        console.log("שגיאה: סוג הספר אינו מתאים לסוג שהמשתמש מעוניין בו.");
    }
    if( isBorrow(currentBook) ){
        console.log("שגיאה: הספר המבוקש כבר מושאל למישהו אחר.");
    }
    if(haveBorrowBook(currentUser)){
        console.log("שגיאה: למשתמש זה כבר יש ספר מושאל (לא ניתן להשאיל יותר מספר אחד).");
    }
    else{
         currentBook.borrow=true;
         currentUser.lend=true;
    }
}

   





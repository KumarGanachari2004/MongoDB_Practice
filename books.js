const mongoose = require('mongoose');
// mongoose.connect('mongodb://127.0.0.1:27017/test');

main().then((res)=>{
    console.log('Connected Successfully',res);
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}

const bookSchema = new mongoose.Schema({
    title: String,
    author: String,
    price: {
        type: Number,
        min:[1,`Price must be at least 1`]
    },  
    discount:{
        type: Number,
        default: 0
    },
    category:{
        type: String,
        enum: ['Fiction', 'Non-Fiction', 'Science', 'History']
    }
});

const Book = mongoose.model('Book', bookSchema);


Book.findByIdAndUpdate("69b03992ad2690addabed4d2", { price: -15.99 }, { new: true }).then((res) => {
    console.log('Book updated successfully', res);
}).catch(err => console.log(err.errors.price.message));     

let book1 = new Book({
    title: 'The Great Man',      
    author: 'F. Scott Fitzgerald',
    price: 12.99,
    category: 'comics'
});
book1.save().then((res) => {
    console.log('Book saved successfully', res);
}).catch(err => console.log(err));
const mongoose = require('mongoose');
// mongoose.connect('mongodb://127.0.0.1:27017/test');

main().then((res)=>{
    console.log('Connected Successfully',res);
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const userSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email: String
});

const User = mongoose.model('User', userSchema);



User.findByIdAndDelete("69ae61f037ab8f9236e1276b").then((res) => {
    console.log('User deleted successfully', res);
}).catch(err => console.log(err));







// User.findOneAndUpdate({ name:"daali" }, { age: 45 },{ new: true }).then((res) => {
//     console.log('User updated successfully', res);
// }).catch(err => console.log(err));

// User.findById("69ae61f037ab8f9236e12769").then((res) => {
//     console.log('Users found successfully', res);
// }).catch(err => console.log(err));  

// User.insertMany([
//     {
//         name: 'daali',
//         age: 30,
//         email: 'daali@gmail.com'
//     },
//     {
//         name: 'Jane Smith',
//         age: 28,
//         email: 'jane.smith@gmail.com'
//     },
//      {
//         name: 'Chitte',
//         age: 35,
//         email: 'chitte@gmail.com'
//     }
// ]).then((res) => {
//     console.log('Users inserted successfully', res);
// }).catch(err => console.log(err));

// const user2=new User({
//     name:'Kumar',
//     age:20,
//     email:'abc@gmail.com'
// }); 

// user2.save().then((res)=>{
//     console.log('User saved successfully',res);
// }).catch(err => console.log(err));
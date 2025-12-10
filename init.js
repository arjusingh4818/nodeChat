const mongoose = require('mongoose');

const chat=require("./models/chat.js");

main().then(()=>{
    console.log("connection successful")
})
.catch(err=>console.log("error "));
async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/test');
} 

let allchats=[
    {
    from:"neha",
    to:"priya",
    msg:"send me your exam sheets",
    created_at:new Date()
    },
    {
    from:"rohit",
    to:"mohit",
    msg:"send me your notes",
    created_at:new Date()
    },
    {
    from:"amit",
    to:"sumit",
    msg:"all the best",
    created_at:new Date()
    },
    {
    from:"tony",
    to:"peter",
    msg:"love you3000",
    created_at:new Date()
    },
    {
    from:"neha",
    to:"priya",
    msg:"send me your exam sheets",
    created_at:new Date()
    },

];

await chat.insertMany(allchats);

//chat1.save().then((res)=>{
   // console.log(res)
//});
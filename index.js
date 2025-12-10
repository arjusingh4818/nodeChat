const express=require("express")
const app=express();
const path=require("path");
const methodoverride=require("method-override");

const chat=require("./models/chat.js");

const mongoose = require('mongoose');
main().then(()=>{
    console.log("connection successful")
})
.catch(err=>console.log("error "));
async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/test');
} 


app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodoverride("_method"));
app.get("/",(req,res)=>{
    res.send("working server");

})

//let chat1=new chat({
  // from:"neha",
    //to:"priya",
    //msg:"send me your exam sheets",
    //created_at:new Date()
//})
//chat1.save().then((res)=>{
  //console.log(res);
//})

//index route
app.get("/chats",async (req,res)=>{
   let chats=await chat.find();
    console.log(chats);
    res.render("index.ejs",{chats});
})

app.get("/chats/new",(req,res)=>{
  res.render("new.ejs");
})
//edit route
const Chat = require("./models/chat");
app.get("/chats/:id/edit",async (req,res)=>{
    let {id}=req.params;
    let chat=await Chat.findById(id);
    res.render("edit.ejs",{chat});
})

//update route
app.put("/chats/:id",async (req,res)=>{
    let {id}=req.params;
    let {msg:newMsg}=req.body;
    let updatedchat=await Chat.findByIdAndUpdate(
        id,
        {msg:newMsg},
        {runValidators:true,new:true}
    );
    console.log(updatedchat);
    res.redirect("/chats")
})
//destroy route
app.delete("/chats/:id",async (req,res)=>{
   let {id}=req.params;
   let deletedchat=await Chat.findByIdAndDelete(id);
   console.log(deletedchat);
   res.redirect("/chats")
})

app.post("/chats",(req,res)=>{
    let {from,to,msg}=req.body;
    let newchat=new chat({
        from:from,
        to:to,
        msg:msg,
        created_at:new Date()
    });
    
    newchat.save()
     .then(()=>{ 
       console.log("chat was saved");
    })
    .catch((err)=>{
        console.log(err);
    });

    res.redirect("/chats");
})



app.listen(8080,()=>{
    console.log("app is listening to server");
})
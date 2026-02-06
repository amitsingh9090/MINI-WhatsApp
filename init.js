// const  connect = require ("mongoose" ); 
const { default: mongoose } = require("mongoose");
const  Chat = require ("./model/chat");


main().then(()=>{
    console.log("Database connected successfully");
}).catch(err=>console.log(err));

async function main(){
    await mongoose.connect("mongodb://localhost:27017/whatsappp");
}

let allchats=[
    {
    from:"Alice",
    to:"Bob",
    msg:"Hello Bob! How are you?",
    created_at:new Date()
},
{
    from:"Bob",
    to:"Alice",
    msg:"I'm good, Alice! How about you?",
    created_at:new Date()
},
{
    from:"Alice",
    to:"Bob",
    msg:"I'm doing great, thanks for asking!",
    created_at:new Date()
}
];

Chat.insertMany( allchats).then((res)=>{
    console.log("Chats saved:",res);
}).catch(err=>console.log(err));

 
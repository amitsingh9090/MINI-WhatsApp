const {Schema,model}=require('mongoose');
  
const chatSchema= new Schema({
     from:{
        type:String,
        required:true
     },
     to:{
        type:String,
        required:true
     },
     msg:{
        type:String,
        maxlength:50
     }, 
     created_at:{
        type:Date,
        required:true,
     }
     }
) ;
const Chat=model('Chat',chatSchema);
module.exports=Chat;
import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    prompt:{
        type:String,
        required:true
    },
    photo:{
        type:String,
        required:true
    }
    
});

const User= mongoose.model("User",userSchema);
export default User;

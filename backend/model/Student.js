import mongoose from "mongoose";

const studentSchema =new mongoose.Schema({
 name:{
         type:String,
         required:true,
         trim:true
 },
     email:{
        type:String,
        required:true,
        unique:true, 
        trim:true,
        lowercase:true
     },
     department:{
         type:String,
         required:true
     },
    age:{
        type:Number,
        required:true,
        min:18,
        max:60
    },
    password:{
        type:String,
        required:true   
    },
    role:{
        type:String,
        enum:["student","admin"],
        default:"student"   
    },

 imageUrl:{
    type:String,
    default:""
 },
 imagePublicId:{
    type:String,
    default:""
 }

})

const Student = mongoose.model("Student",studentSchema);
export default Student;
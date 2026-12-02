import Student from "../model/Student.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import bcrypt from "bcrypt";

//get all students
export const getStudents=async(req,res)=>{
    try{
    const students=await Student.find();
    res.status(200).json(students);
    }catch(err){
    res.status(500).json({message:err.message})
}
} ;

// add student
 export const addStudent=async(req,res)=>{
    try{
    let imageUrl="";
    let imagePublicId="";

    if(req.file){
        const result=await uploadToCloudinary(req.file.buffer);
        imageUrl=result.secure_url;
        imagePublicId=result.public_id;
    }

    const student=await Student.create({
        name:req.body.name,
        email:req.body.email,
        department:req.body.department,
        age:req.body.age,
        imageUrl: imageUrl,
        imagePublicId: imagePublicId
    });
    if(!student){
        return res.status(400).json({message:"Student not created"});
    }else{
    res.status(201).json({message: "Student created successfully",student});
    }
    }catch(err){
        res.status(500).json({message:err.message});
    }
};
//get one student
export const getStudent=async(req,res)=>{
    try{
    const student=await Student.findById(req.params.id);
    if(!student){
        res.status(404).json({"message":"Student not found"});
    } else {
        res.status(200).json(student);
    }
}catch(err){
    res.status(500).json({message:err.message});
}
};

//update student
export const updateStudent=async(req,res)=>{
    try{
    const student=await Student.findByIdAndUpdate(req.params.id,req.body,
        {new :true,runValidator:true}
    );
    if(!student){
        return res.status(404).json({"message":"Student not found"});                              
    } 
        res.status(201).json(student);
}catch(err){
    res.status(400).json({message:err.message});
}
    
};

//delete student
export const deleteStudent=async(req,res)=>{
    try{
    const student=await Student.findByIdAndDelete(req.params.id);       
    if(!student){
         return res.status(404).json({"message":"Student not found"});
    }                 
           res.status(200).json({"message":"Student deleted successfully"});
}catch(err){
    res.status(500).json({message:err.message});
}

};
//register student

export const registerStudent=async(req,res)=>{
    try{
        const hashedPassword=await bcrypt.hash(req.body.password,10);
        const student=await Student.create({
            name:req.body.name,
            email:req.body.email,
            department:req.body.department,
            age:req.body.age,
            password:hashedPassword,
            role:"student"
        });
        res.status(201).json({message: "Student registered successfully", student});
    }catch(err){
        res.status(500).json({message:err.message});
    }
};

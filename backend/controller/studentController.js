import Student from "../model/Student.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";

//get all students
export const getStudents=async(req,res)=>{
    try{
    const students=await Student.find();
    //audit log
    logger.info("All Students Fetched");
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
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const student=await Student.create({
        name:req.body.name,
        email:req.body.email,
        department:req.body.department,
        age:req.body.age,
        password:hashedPassword,
        role:req.body.role,
        imageUrl: imageUrl,
        imagePublicId: imagePublicId
    });

    //audit log
    logger.info("Student Added",{
        studentId:student._id
    });
    if(!student){
        return res.status(400).json({message:"Student not created"});
    }else{
    res.status(201).json({message: "Student created successfully",student});
    }
    }catch(err){
        logger.error("Error adding student",{
            error:err.message,
        email: req.body.email});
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
    //Audit log
     logger.info("Student Updated",{
        studentId:student._id
    });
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
    //Audit log
     logger.info("Student Deleted",{
        studentId:student._id
    });               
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
        //audit logs
         logger.info("Student Registered",{
        studentId:student._id
    });
        res.status(201).json({message: "Student registered successfully", student});
    }catch(err){
        res.status(500).json({message:err.message});
    }
};


// Login student
export const loginStudent = async (req, res) => {
    try {
        const student = await Student.findOne({
            email: req.body.email
        }).select("+password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const isMatch = await bcrypt.compare(
            req.body.password,
            student.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }
        //audit logs
         logger.info("Student Logged in",{
        studentId:student._id,
        email:student.email
    });

        // Generate JWT token
        const token = jwt.sign(
            {
                id: student._id,
                name: student.name,
                role: student.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // Store token in HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,//process.env.NODE_ENV === "production",
            sameSite:"none",//"lax"
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: "Login successful"
        });

    } catch (error) {
        console.log("Login error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

//get profile 


export const getProfile=async(req,res)=>{
    try{    
        const student=await Student.findById(req.user.id).select("-password");
        res.json({
            success:true,
            student
        });
    }catch(error){
        res.status(500).json({message:error.message});
    }
    
};



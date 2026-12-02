import express from "express";
import {getStudents,addStudent,getStudent,updateStudent,deleteStudent} from "../controller/studentController.js";
import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import  {registerStudent} from "../controller/studentController.js";
const router=express.Router();

 router.get("/",getStudents);
 router.post("/",upload.single("file"),validateSchema,addStudent);
 router.get("/:id",getStudent);
 router.put("/:id",validateSchema,updateStudent);
 router.delete("/:id",deleteStudent);
 router.post("/register",registerStudent);

 //for backend only 
//  router.post("/upload",upload.single("file"),(req,res)=>{
//     if(!req.file){
//         return res.status(400).json({message: "No file uploaded"});
//     }else{
//         return res.status(200).json({message:"file uploaded successfully",file:req.file})
//     }
//  });
 export default router;

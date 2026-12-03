import express from "express";
import {getStudents,addStudent,getStudent,updateStudent,deleteStudent} from "../controller/studentController.js";
import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import  {registerStudent,loginStudent,getProfile} from "../controller/studentController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router=express.Router();

 router.get("/",getStudents);
 router.post("/",upload.single("file"),validateSchema,addStudent);
 router.post("/register",registerStudent);
 router.post("/login",loginStudent);
  router.get("/profile",authMiddleware,getProfile);
 router.get("/:id",getStudent);
 router.put("/:id",validateSchema,updateStudent);
 router.delete("/:id",deleteStudent);



 //for backend only 
//  router.post("/upload",upload.single("file"),(req,res)=>{
//     if(!req.file){
//         return res.status(400).json({message: "No file uploaded"});
//     }else{
//         return res.status(200).json({message:"file uploaded successfully",file:req.file})
//     }
//  });
 export default router;

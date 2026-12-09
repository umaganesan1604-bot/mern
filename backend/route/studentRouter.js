import express from "express";
import {getStudents,addStudent,getStudent,updateStudent,deleteStudent} from "../controller/studentController.js";
import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import  {registerStudent,loginStudent,getProfile} from "../controller/studentController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router=express.Router();

 //router.get("/",getStudents);
 //router.post("/",upload.single("file"),validateSchema,addStudent);
 router.post("/register",registerStudent);
 router.post("/login",loginStudent);
 router.get("/profile",authMiddleware,getProfile);
 router.post("/",authMiddleware,roleMiddleware("admin"),addStudent);
 router.get("/",authMiddleware,roleMiddleware("admin","student"),getStudents);
 router.get("/:id",getStudent);
 router.put("/:id",authMiddleware,roleMiddleware("admin"),updateStudent);
 router.delete("/:id",authMiddleware,roleMiddleware("admin"),deleteStudent);
//  router.post("/",addStudent);
//  router.get("/",getStudents);
//  router.put("/:id",updateStudent);
//  router.delete("/:id",deleteStudent);
//  router.get("/:id",getStudent);

 //for backend only 
//  router.post("/upload",upload.single("file"),(req,res)=>{
//     if(!req.file){
//         return res.status(400).json({message: "No file uploaded"});
//     }else{
//         return res.status(200).json({message:"file uploaded successfully",file:req.file})
//     }
//  });
 export default router;

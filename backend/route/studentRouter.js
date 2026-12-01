import express from "express";
import {getStudents,addStudent,getStudent,updateStudent,deleteStudent} from "../controller/StudentController.js";
import validateSchema from "../middleware/validateSchema.js";
const router=express.Router();

 router.get("/",getStudents);
 router.post("/",validateSchema,addStudent);
 router.get("/:id",getStudent);
 router.put("/:id",validateSchema,updateStudent);
 router.delete("/:id",deleteStudent);
 export default router;

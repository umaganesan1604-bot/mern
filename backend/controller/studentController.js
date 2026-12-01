import Student from "../model/student.js";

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
    const student=await Student.insertOne(req.body);
    res.status(201).json(student);}
    catch(err){
        res.status(400).json({message:err.message});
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

}

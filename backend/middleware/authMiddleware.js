
import jwt from "jsonwebtoken";

const authMiddleware=(req,res,next)=>{
    const token=req.cookies.token;

    if(!token){
        return res.status(401).json({message:"please login first"});
    }

    try{
        //verify token
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        //store user data in request object
        req.user=decoded;
        next(); 
    } catch (error) {
        return res.status(401).json({message:"Invalid token"});
    }   
};
export default authMiddleware;
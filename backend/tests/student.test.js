//import "dotenv/config";
// import mongoose from "mongoose";
// import connectDB from "../config/db.js";
//  import request from "supertest";
//  import app from "../app.js";

// import { connectTestDB,clearTestDB,closeTestDB } from "./setup.js";

// beforeAll(async () =>{
//     await connectTestDB();
// });
// beforeEach(async () =>{
//     await clearTestDB();
// })
// afterAll(async () => {
//     await closeTestDB();
// });

// describe("Student API Testing",() =>{
//    test("GET students",async () =>{
//     const response=await request(app)
//     .get("/api/students");

//     expect(response.status).toBe(200);
//    });

//    test("POST Student",async ()=>{
//     const newStudent = {
//         name:"seetha",
//         email:"seetha@gmail.com",
//         department:"CSBS",
//         age:"23",
//         password:"seethauma",
//         imageUrl:"http://example.com/image.jpg",
//         imagePublicId:"image123"
//     };
//     const response = await request(app)
//     .post("/api/students")
//     .send(newStudent);

//     expect(response.status).toBe(201);
//     expect(response.body.message).toBe("Student created successfully");
//    })

//    // update 
//     test("PUT Student",async ()=>{
//     const newStudent = {
//         name:"seetha",
//         email:"seetha@gmail.com",
//         department:"CSBS",
//         age:"23",
//         password:"seethauma",
//         imageUrl:"http://example.com/image.jpg",
//         imagePublicId:"image123"
//     };

//     const response = await request(app)
//     .post("/api/students")
//     .send(newStudent);

//     let studentId=response.body.student._id;
//     const updatedStudent={
//          name:"magi",
//         email:"magi@gmail.com",
//         department:"CSBS",
//         age:"20",
//         password:"magiuma",
//         imageUrl:"http://example.com/image.jpg",
//         imagePublicId:"image123"
//     };
    
//     const respons = await request(app)
//     .put(`/api/students/${studentId}`)
//     .send(updatedStudent);


//     expect(respons.status).toBe(201);
//    });

//     test("DELETE Student",async ()=>{
//     const newStudent = {
//         name:"seetha",
//         email:"seetha@gmail.com",
//         department:"CSBS",
//         age:"23",
//         password:"seethauma",
//         imageUrl:"http://example.com/image.jpg",
//         imagePublicId:"image123"
//     };

//     const response = await request(app)
//     .post("/api/students")
//     .send(newStudent);

//     let studentId=response.body.student._id;
//     const deletedStudent={
//          name:"magi",
//         email:"magi@gmail.com",
//         department:"CSBS",
//         age:"20",
//         password:"magiuma",
//         imageUrl:"http://example.com/image.jpg",
//         imagePublicId:"image123"
//     };
    
//     const respons = await request(app)
//     .delete(`/api/students/${studentId}`)
//     .send(deletedStudent);


//     expect(respons.status).toBe(200);
//     expect(respons.body.message).toBe("Student deleted successfully");
//    });
// })

// beforeAll(async () => {
//     await connectDB();
// },15000);

// afterAll(async () => {
//     await mongoose.disconnect();
// });

import request from "supertest";
import app from "../app.js";
import jwt from "jsonwebtoken";
import Student from "../model/Student.js";
import bcrypt from "bcrypt";

import {
  connectTestDB,
  clearTestDB,
  closeTestDB
} from "./setup.js";

let adminToken;
let studentToken;

beforeAll(async () => {
  await connectTestDB();

  const hashedPassword = await bcrypt.hash("admin123", 10);

  const admin = await Student.create({
    name: "Test Admin",
    email: "admin@test.com",
    department: "CSBS",
    age: 25,
    password: hashedPassword,
    role: "admin"
  });

  const student = await Student.create({
    name: "Test Student",
    email: "student@test.com",
    department: "CSBS",
    age: 22,
    password: hashedPassword,
    role: "student"
  });

  adminToken = jwt.sign(
    {
      id: admin._id,
      name: admin.name,
      role: admin.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  studentToken = jwt.sign(
    {
      id: student._id,
      name: student.name,
      role: student.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
});

beforeEach(async () => {
  // Keep admin and student test accounts.
  // Remove other test students.
  await Student.deleteMany({
    email: { $nin: ["admin@test.com", "student@test.com"] }
  });
});

afterAll(async () => {
  await closeTestDB();
});

describe("Student API Testing", () => {

  const newStudent = {
    name: "Seetha",
    email: "seetha@gmail.com",
    department: "CSBS",
    age: 23,
    password: "seethauma",
    role: "student"
  };

  test("GET students", async () => {
    const response = await request(app)
      .get("/api/students")
      .set("Cookie", `token=${studentToken}`);

    expect(response.status).toBe(200);
  });

  test("POST Student", async () => {
    const response = await request(app)
      .post("/api/students")
      .set("Cookie", `token=${adminToken}`)
      .send(newStudent);

    expect(response.status).toBe(201);
    expect(response.body.message).toBe(
      "Student created successfully"
    );
  });

  test("PUT Student", async () => {
    const created = await Student.create({
      ...newStudent,
      email: "update@gmail.com",
      password: await bcrypt.hash("seethauma", 10)
    });

    const updatedStudent = {
      name: "Magi",
      email: "magi@gmail.com",
      department: "CSBS",
      age: 20
    };

    const response = await request(app)
      .put(`/api/students/${created._id}`)
      .set("Cookie", `token=${adminToken}`)
      .send(updatedStudent);

    expect(response.status).toBe(201);
    expect(response.body.name).toBe("Magi");
  });

  test("DELETE Student", async () => {
    const created = await Student.create({
      ...newStudent,
      email: "delete@gmail.com",
      password: await bcrypt.hash("seethauma", 10)
    });

    const response = await request(app)
      .delete(`/api/students/${created._id}`)
      .set("Cookie", `token=${adminToken}`);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe(
      "Student deleted successfully"
    );
  });

});


// describe("Student api Testing", () => {

//     test("GET /api/student should return success", async () => {
//         const response = await request(app).get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("Student API is running");
//     });

//     test("GET /api/students should return 401", async () => {
//         const response = await request(app).get("/api/students");

//         expect(response.status).toBe(401);
//     });

// });

// const agent=request.agent(app);
// let studentId;

// const testStudent={
//     name:"test student",
//     email:"test@gmail.com",
//     department:"CSE",
//     age:"22",
//     password:"test123",
//     imageUrl:"imageUrl",
//     imagePublicId:"imagePublicId"
// };

// beforeAll(async () =>{
//     await connectDB();
//     const login = await agent
//     .post("/api/students/login")
//     .set("Content-Type","application/json","chartset=utf-8")
//     .send({
//         email:process.env.TEST_EMAIL,
//         password:process.env.TEST_PASSWORD
//     });
//     console.log("Login Status:",login.status);
//     console.log("Login response:",login.body);

//     expect(login.status).toBe(200);
// },30000);

// afterAll(async () =>{
//     await mongoose.disconnect();
// },10000);

// describe("Student CRUD Testing",()=>{
//     test("POST - Add Student",async () =>{
//         const response=await agent
//         .post("/api/students")
//         .send(testStudent);

//         expect(response.status).toBe(201);
//         expect(response.body.message).toBe("Student created successfully");

//         studentId=response.body.student._id;
//     });
// });
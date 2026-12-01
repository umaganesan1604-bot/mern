import React, { useState } from 'react';
import axios from 'axios'

const allowedDomain = "https://jsonplaceholder.typicode.com";

const api = axios.create({
    baseURL: allowedDomain
})

//domain whitelisting
api.interceptors.request.use((config) => {
    const url = new URL(config.url, config.baseURL)

    if (url.origin !== allowedDomain) {
        throw new Error("Request to unallowed domain blocked")
    }

    return config;
});

const Students = () => {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [email,setEmail] = useState("");

    //get students
    const getstudents = async () => {
        try {
            const response = await api.get("/users");
            setStudents(response.data);
        } catch (error) {
            console.error("Error fetching students:", error);
        }
    };
    //add students

    const addStudent = async () => {
        try {
            const response = await api.post("/users", { name:name ,email:email
            });
            setStudents([...students, response.data]);
            setName("");
            setEmail("");
        } catch (error) {
            console.error("Error adding student:", error);
        }
    };

    //update students
    const updateStudent = async (id) => {
        try {
            const response = await api.put(`/users/${id}`, { name:name ,email:email });
             const updatedStudent = students.map(student => student.id === id ? response.data : student);
             setStudents(updatedStudent);
        } catch (error) {
            console.error("Error updating student:", error);    
        }   
      };
    return (
        <div>
            <p className=" bg-yellow-500 text-black p-2 rounded">Student data</p>
            <button className="mt-3 bg-blue-300 text-white p-2 rounded" onClick={getstudents}>Get Students</button>
            <br></br> 
            <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e)=>{setName(e.target.value)}}
            />
             <input
                type="text"
                placeholder="Enter email"
                value={email}
                onChange={(e)=>{setEmail(e.target.value)}}
            />
            
            <ul>
                {
                    students.map((student, index) => (
                        <li key={index}>{student.name} - {student.email}
                        <br/>
                        <button className="mt-3 bg-red-900 text-white p-2 rounded" onClick={() => setName(student.name) & setEmail(student.email )}>Edit</button>
                        <br/>
                     <button className="mt-3 bg-black text-white p-2 rounded" onClick={() => updateStudent(student.id)}>Update Student</button> 

       
                        </li>
                       
                    ))
                }
            </ul>
            <br/>
           
             <button className="mt-3 bg-black text-white p-2 rounded" onClick={addStudent}>Add Student</button>
            {/* <button className="mt-3 bg-black text-white p-2 rounded" onClick={() => updateStudent(2,{name:name,email:email})}>Update Student</button> */}
        </div>
    )
}

export default Students
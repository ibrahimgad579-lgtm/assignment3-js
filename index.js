/* /
part 1 
Q1

is the mechanism that allows Node.js to handle asynchronous operations without blocking the main thread. It continuously checks for completed asynchronous tasks and executes their callbacks when the Call Stack is empty.

======================================================================================
Q2
libuv is a C/C++ library used by Node.js to handle asynchronous and non-blocking operations. It manages the Event Loop, and provides a Thread Pool for tasks such as file system operations and some cryptographic operations.
======================================================================================
Q3

Node.js sends asynchronous operations to libuv or the operating system . When the operation finishes, its callback is placed in the appropriate queue, and the Event Loop executes it when the Call Stack is empty.
======================================================================================
Q4
Call Stack: Stores and executes synchronous JavaScript functions.
Event Queue: Stores callbacks that are ready to be executed after asynchronous operations complete.
Event Loop: Continuously checks whether the Call Stack is empty and moves ready callbacks from the queues to the Call Stack.
======================================================================================
Q5
The Thread Pool is a group of background threads managed by libuv to handle certain blocking operations, such as file system, cryptography, and compression tasks. The default size is 4 threads
===========================================================================================
Q6
Node.js executes JavaScript on a single main thread. Non-blocking operations are delegated to the operating system or libuv, 
allowing the main thread to continue executing other code. Blocking operations keep the main thread busy and prevent the Event Loop from processing other tasks, which can reduce 
   */
/* const express = require ("express");
const fs = require("node:fs");
const { join } = require("node:path");
const app = express();

app.use(express.json());


app.post("/users",(req ,res ,next)=>{
    const {id ,name ,age ,email}= req.body;
    const data = fs.readFileSync("./users.json","utf8");
    const users = JSON.parse(data);
    
    const UserExist =users.find((user)=>{
        UserExist==user.email;
    })

if(UserExist){
   return res.status(409).json({ message: "Email already exist"})
}
users.push({ id, name, age, email });
fs.writeFileSync("./users.json",JSON.stringify(users,null,2));
res.status(202).json({massage:"done",user: { id, name, age, email }})
})

app.patch("/users/:id",(req ,res ,next)=>{
    const id =Number(req.params.id);
    const {name, age, email}= req.body;
    const data = fs.readFileSync("./users.json","utf8");
    const users =JSON.parse(data);

    const UserId =users.find((user)=>{
       return user.id === id;
    })
    if(!UserId){
        return res.status(404).json({ message: "User no found"})
    }
    if(name !==undefined){
        UserId.name = name;
    }
    if(age!==undefined){
        UserId.age = age;
    }
    if(email!==undefined){
        UserId.email = email;
    }
    fs.writeFileSync("./users.json",JSON.stringify(users,null,2))
    res.status(200).json({massage:"done",UserId})


})

app.delete("/users/:id",(req, res ,next)=>{
    const id = req.params.id;
    const data = fs.readFileSync("./users.json","utf8");
    const users = JSON.parse(data);
    const UserIndex = users.findIndex((user)=>{
        return user.id == id;
    })
    if(UserIndex === -1){
        return res.status(404).json({ message: "User no found"})
    }
    users.splice(UserIndex,1);
    fs.writeFileSync("./users.json",JSON.stringify(users,null,2));

    res.status(200).json({massage:"User deleted successfully",})
})
app.get("/user/getByName",(req,res,next)=>{
    const name =req.query.name;
    const data =fs.readFileSync("./users.json","utf8");
    const users =JSON.parse(data);
    const UserName = users.find((user)=>{
      return  user.name === name;
    })
    if (!UserName) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.status(200).json({
        message: "done",UserName });
    
})

app.get("/user",(req,res,next)=>{
    const data =fs.readFileSync("./users.json","utf8");
    const users =JSON.parse(data);
    res.status(200).json( {massage:"done", users });
})

app.get("/user/:id", (req, res, next) => {

    const id = req.params.id;

    const data = fs.readFileSync("./users.json", "utf8");

    const users = JSON.parse(data);

    const user = users.find((user) => {
        return user.id == id;
    });

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.status(200).json({
        message: "done",
        user
    });
});
app.use((req, res, next) => {
    res.status(404).json({  message: "API url not found" })});

app.listen(3000,()=>{
    console.log("Server running on port 3000");
}) */

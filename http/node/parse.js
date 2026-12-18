// data: req data received in chunk
// end: complete received
// error: 

// const http = require("http")

// const server = http.createServer((req, res)=>{
//     if(req.method=="POST" && req.url==="/students"){
//         let body = ""

//         //1st step : Receive request data
//         req.on("data",(chunk)=>{
//             console.log("Received data:", chunk.toString());
//             body += chunk.toString()
//         })
//         //2nd step  process complete req body
//         req.on("end", ()=>{
//             try{
//                 const student = JSON.parse(body);
//                 console.log("Student data:", student);
//                 res.writeHead(201,{
//                 "Content-Type": "application/json"
//                 })
//                 res.end(JSON.stringify({
//                     success:true,
//                     message: "Student created successfully",
//                     data:student
//                 }))
//             } catch(err){
//                 res.writeHead(400, {
//                     "Content-Type" : "application/json"
//                 })
//                 res.end(JSON.stringify({
//                     success:false,
//                     message:"Invalid Data"
//                 }))
//             }
//         })
//         req.on("error",(error)=>{
//             console.log(error)
//         })
//     }
// })
// server.listen(3001, ()=>{
//     console.log("server running on port 3001");
// })


// // client sends post req -> collect ncoming req (req.om(data));
// // -> [req.on(end)] complete body rec -> convert string to object;

   ///  MIDDLEWEAR;


   
// function middleware(req, res, next){
//     console.log("Middleware exeuted")
//     next()
// }


// function add(){

// }
// middleware(add)


const http = require('http')

// middleware
function logger(req, res, next){
    console.log("request recieved")
    console.log("Method: ", req.method)
    console.log("URL:" , req.url)
    next()
}

const server = http.createServer((req, res)=>{
    logger(req, res, ()=>{
        res.end("Hello frome Node.js")
    })
})

server.listen(3000, ()=>{
    console.log("Server is Running on port 3000")
})
const { response } = require("express")
const http = require("http")


const server = http.createServer((req, res)=>{
    // res.end("hello from Node.js server")
    // console.log(req.url)
    // console.log(req.url)
    // console.log(req.method)
    // console.log(req.headers)
    // res.end("Request Recieved")

    // res.statusCode = 200
    // res.setHeader("Content-Type", "Text/plain")
    // res.end("NODE JS")
    // if(req.url === '/'){
    //     res.end("Home page")
    // }
    // else if(req.url == "/about"){
    //     res.end("About page")
    // }
    // else if(req.url == '/contact'){
    //     res.end("Contact Page")
    // }else{
    //     res.statusCode = 404, 
    //     res.end("Respond not found")
    // }

     if(req.url == "/student" && req.method == "GET"){

        res.end("Getting Students Data")
     }else if(req.url == "/student" && req.method == "POST"){
        res.end("Creating Statement")
     }
       })

// server.listen(3000, ()=>{
//     console.log("server is running on port 3000")
// })
// server.listen(3000)
server.listen(3000)

// Routing

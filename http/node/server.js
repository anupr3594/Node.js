const http = require("http")
const fs = require("fs")

const server = http.createServer((req, res)=>{
    // Home Route
    if(req.url === "/"){
        path.join(
            __dirname,
            "public",
            "index.html"
        )
        fs.readFile(fileURLToPath, "utf-8", (err, data)=>{
            if(err){
                res.statusCode = 500,
                res.end("internal server")
            }
            res.setHeader("Contnt-Type" , "text/html")
            res.end(data);
        })
        server.listen(3000, ()=>{
            console.log("server is running ")
        })
    }
})
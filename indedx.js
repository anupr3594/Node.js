// // const os = require("os")
// // console.log(os.platform())
// // console.log(os.arch())
// // console.log(os.cpus())
// // console.log(os.totalmem())
// // console.log(os.freemem())


// // path models;
// const path = require('path')

// // const filepath = "C:\Users\anupr\OneDrive\Desktop\NODE.JS>" 
// // console.log(path.extname(filepath))

// // console.log()

// const filepath  = path.join(
//     "folder",
//     "images",
//     "photo.png"
// )
// console.log(filepath)

// // resolve;

// const res  =  path.resolve(
//     "folder",
//     "server.js"
// )
// console.log(res)

// // absolutepath;
// console.log(path.isAbsolute("C:\Users\anupr\OneDrive\Desktop\NODE.JS>"))
const fs = require("fs")

console.log(fs.readFileSync("data.txt"))

// const fs = require("fs")
// // let data = fs.readFileSync("data.txt",
// //     "utf-8")

// //     // replace
// //     data = data.replace("Bca" , "B.Tech")

// // // write
// // fs.writeFileSync("data.txt", data)

// // // folder create;

// // fs.mkdirSync("src")
// // console.log("Folder created ")

// fs.writeFile("data.txt", "Dummy Date",(err)=>{
//     if(err){
//         console.log(err)
//         return
//     }
//     console.log("File Created")

// })


// fs.readFile("data.txt", "utf-8", (data,err)=>{
//     if(err){
//         console.log(err)
//         return
//     }
//     console.log(data);

// })

const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function menu() {
    console.log(`
====== FILE MANAGER ======

1. Create File
2. Read File
3. Update File
4. Append File
5. Delete File
6. Rename File
    `);

    rl.question("Enter your choice: ", (choice) => {

        switch (choice) {

            case "1":
                rl.question("Enter filename: ", (name) => {
                    rl.question("Enter content: ", (data) => {
                        fs.writeFile(name, data, (err) => {
                            if (err) console.log(err.message);
                            else console.log("File created!");
                            menu();
                        });
                    });
                });
                break;

            case "2":
                rl.question("Enter filename: ", (name) => {
                    fs.readFile(name, "utf-8", (err, data) => {
                        if (err) console.log(err.message);
                        else console.log("Content:", data);
                        menu();
                    });
                });
                break;

            case "3":
                rl.question("Enter filename: ", (name) => {
                    rl.question("Enter new content: ", (data) => {
                        fs.writeFile(name, data, (err) => {
                            if (err) console.log(err.message);
                            else console.log("File updated!");
                            menu();
                        });
                    });
                });
                break;

            case "4":
                rl.question("Enter filename: ", (name) => {
                    rl.question("Enter content: ", (data) => {
                        fs.appendFile(name, "\n" + data, (err) => {
                            if (err) console.log(err.message);
                            else console.log("Content appended!");
                            menu();
                        });
                    });
                });
                break;

            case "5":
                rl.question("Enter filename: ", (name) => {
                    fs.unlink(name, (err) => {
                        if (err) console.log(err.message);
                        else console.log("File deleted!");
                        menu();
                    });
                });
                break;

            case "6":
                rl.question("Enter old filename: ", (oldName) => {
                    rl.question("Enter new filename: ", (newName) => {
                        fs.rename(oldName, newName, (err) => {
                            if (err) console.log(err.message);
                            else console.log("File renamed!");
                            menu();
                        });
                    });
                });
                break;
        }
    });
}

menu();
// const fs = require("fs")
// const express = require("express")


// const app = express()
// const dotenv = require("dotenv")
// dotenv.config()
// const port = process.env.PORT || 3000


// // app.get("/", (req,res)=>{
// // //    fs.readFile("./src/long-doc.txt", (err, data)=>{
// // //     res.end(data)
// // const stream = fs.createReadStream("./src/long-doc.txt", "utf-8")
// // stream.on('data', (chunk)=> res.write(chunk))
// // stream.on("end", () => res.end())
// // stream.on("error", (err)=>{
// //     res.send(err)
// // })
// //    })


// app.get("/", (req,res)=>{
//     const stream = fs.createReadStream("./src/long-doc.txt", "utf-8")
//      stream.pipe(res)
// })




// app.listen(port, ()=>{
//     console.log(`running at http://localhost:${port}`);
    
// })



const fs = require("fs")
const path = require("path")
const express = require("express")

const app = express()
const PORT = 3000


const filePath = path.join(__dirname, "long-doc.txt")
const copyPath = path.join(__dirname, "copy.txt")


app.get("/read", (req, res) => {
//   res.setHeader("Content-Type", "text/plain")

  const readStream = fs.createReadStream(filePath, "utf-8")

  readStream.on("error", (err) => {
    res.status(500).send("Error reading file")
  })

  readStream.pipe(res)
})

app.get("/copy", (req, res) => {
  const readStream = fs.createReadStream(filePath)
  const writeStream = fs.createWriteStream(copyPath)

  readStream.pipe(writeStream)

  writeStream.on("finish", () => {
    res.send("File copied successfully using pipe")
  })
})

app.get("/stats", (req, res) => {
  fs.stat(filePath, (err, stats) => {
    if (err) {
      return res.status(500).send("Cannot read stats")
    }

    res.json({
      size: stats.size + " bytes",
      isFile: stats.isFile(),
      isDirectory: stats.isDirectory(),
      createdAt: stats.birthtime,
      modifiedAt: stats.mtime,
    })
  })
})

// fs.watch(filePath, (eventType, filename) => {
//   if (filename) {
//     console.log(`File changed: ${filename}`)
//     console.log(`Event type: ${eventType}`)
//   }
// })

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
  console.log("Routes:")
  console.log("/read  -> Read large file")
  console.log("/copy  -> Copy file using pipe")
  console.log("/stats -> File metadata")
})

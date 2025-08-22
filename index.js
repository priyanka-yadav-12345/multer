import express from 'express'
import multer from 'multer'
import path from 'path'

const app = express()

// storage engine define karo
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'upload')   // folder ka naam
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname)  // original file name rakhega
    }
})

const upload = multer({ storage })

app.get("/", (req, res) => {
    res.send(`
        <form action="/upload" method="post" enctype="multipart/form-data">
        <input type="file" name="myfile"> 
        <button>Upload File</button>
        </form>
        `)
})

app.post("/upload", upload.single('myfile'), (req, res) => {
    res.send("File uploaded successfully: " + req.file.originalname)
})

app.listen(3000, () => console.log("Server started on 3000"))
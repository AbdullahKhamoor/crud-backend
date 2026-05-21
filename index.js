import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import UserModel from "./Models/User.js"

const app = express()
app.use(cors({
    origin:[ 
        "https://crud-project-c8b4.vercel.app",
        "http://localhost:5173"
    ],
    credentials: true
}))
app.use(express.json())

mongoose.connect(process.env.MONGODB_URL)
.then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));
  console.log("sasd");

// mongoose.connection.on("connected", () => {
//     console.log("Connected_to_MongoDb")
// })
app.get("/api", async (req,res) => {
    await UserModel.find()
    .then(users =>  res.json(users))
    .catch(err => res.json(err))
})
app.get("/", async (req,res) => {
    await UserModel.find()
    .then(users =>  res.json(users))
    .catch(err => res.json(err))
})


app.post('/create', async (req,res) => {
    await UserModel.create(req.body)
    .then(user => res.json(user))
    .catch(err => res.json(err))
})


app.put('/update/:id', async (req,res)=>{
    const id = req.params.id
    await UserModel.findByIdAndUpdate({_id: id}, {
        name: req.body.name,
        email: req.body.email,
        age: req.body.age
     
    }).then(user => res.json(user))
    .catch(err => res.json(err))
} )

app.delete('/deleteuser/:id', async (req,res)=> {
    const id = req.params.id;
    await UserModel.findByIdAndDelete({_id:id})
    .then(response => res.json(response))
    .catch(err => res.json(err))
})


// Local server (Vercel par ignore hoga)
if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 3001;
    app.listen(PORT, () => {
        console.log(`Server is Running on port ${PORT}`)
    })
} 

export default app
// export default function handler(req, res) {
//   res.json({ message: "API working" });
// }
// module.exports =  function handler(req, res) {
//   res.json({ message: "API working" });
// }
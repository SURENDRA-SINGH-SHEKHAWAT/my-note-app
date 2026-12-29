const express=require("express")
const cors= require("cors")
const noteModel=require("./models/note.models")
const path =require("path")

const app=express()

app.use(cors())
app.use(express.json())
app.use(express.static("./public"))

app.post("/api/note",async(req,res)=>{
     
    const notes=req.body 

    const note= await noteModel.create(notes)

    res.status(201).json({
        message:"note has been created",
        note
    })
})

app.get("/api/note",async(req,res)=>{
         
    const note= await noteModel.find()

    res.status(200).json({
        message:"note has been fetched",
        note
    })
})

app.patch("/api/note/:id",async(req,res)=>{

    const id=req.params.id

    const{title,desc}=req.body

    const note= await noteModel.findByIdAndUpdate(
        id,
        {title,desc},
        {new:true,runValidators:true}
    )

    res.status(200).json({
        message:"note has been updated",
        note
    })

})

app.delete("/api/note/:id",async(req,res)=>{
 
     const id=req.params.id

     const note= await noteModel.findByIdAndDelete(id)

     res.status(200).json({
        message:"note has been delete" ,
        note
     })

})


app.use('*name',(req,res)=>{
      res.sendFile(path.join(__dirname,"..","/public/index.html"))
})





module.exports=app



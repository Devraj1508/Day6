/**
 creating a server
configuring a server

 */
const express=require("express")
const app=express();
const cors=require("cors")
const notes_model=require("./models/notesmodel")

app.use(express.json());
app.use(cors());

//Post api
app.post("/api/notes",async(req,res)=>{
    const {title,description}=req.body

    const notes=await notes_model.create({
        title,description
    })
    res.status(201).json({
        message:"message send sucessfuly",
        notes
    })
})
app.get("/api/notes",async(req,res)=>{
    const notes=await notes_model.find();
    res.status(200).json({
        message:"notes fetch sucessfully",
        notes
    })
})
app.delete("/api/notes/:id",async(req,res)=>{
    const id = req.params.id;
    console.log(id);
    await notes_model.findByIdAndDelete(id);
    res.status(201).json({
        message:"Deleted sucessfuly"
    })
})
app.patch("/api/notes/:id",async(req,res)=>{
    const id = req.params.id;
    console.log(id);
    const {description}=req.body
    await notes_model.findByIdAndUpdate(id,{description});
    res.status(201).json({
        message:"updated sucessfuly"
    })
})


module.exports=app
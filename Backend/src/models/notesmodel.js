const mongoose=require("mongoose")

//schema
const notesschema=new mongoose.Schema({
    title:String,
    description:String
})
const notes_model=mongoose.model("notes",notesschema);

module.exports=notes_model;
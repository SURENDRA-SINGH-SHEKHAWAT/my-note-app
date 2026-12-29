const mongoose=require("mongoose")




const noteSCHEMA= new mongoose.Schema({

    title:{
        type: String,
        require:true
    },
    desc:{
        type:String
    }

})

const noteModel = mongoose.model("note",noteSCHEMA)


module.exports=noteModel
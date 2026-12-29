const mongoose=require("mongoose")

function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("DB connect successfully")
    })
    
}


module.exports=connectToDB
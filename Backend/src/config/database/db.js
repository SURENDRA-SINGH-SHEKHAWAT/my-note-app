const mongoose=require("mongoose")

function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("DB connect successfully")
    })
    .catch((err) => {
    console.log("DB connection failed:", err.message)
    process.exit(1)
})
}


module.exports=connectToDB
const mongoose = require('mongoose')

mongoose.connect(process.env.DBConnectionString).then(res=>{
    console.log("MongoDb Connected");
}).catch(err=>{
    console.log("MongoDb Connection Failed "+err);
})
const jwt = require('jsonwebtoken')

const adminMiddleware = (req,res,next)=>{
    console.log("Inside admin jwt Middleware");
    console.log(req.headers.authorization.slice(7));
    try{
    const token = req.headers.authorization.slice(7)
    const jwtVerification = jwt.verify(token,process.env.jwtKey)
    console.log(jwtVerification);
    req.payload = jwtVerification.userMail
    if(jwtVerification.role=="Admin"){
        next()
    }else{
        res.status(403).json("Authorization is denied...Only admin can access")
    }
}catch(err){
    res.status(402).json("Authorization Error")
}
}
module.exports = adminMiddleware
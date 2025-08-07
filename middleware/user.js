const {User}=require("../db");
const JWT_SECRET=require("../config")

// middlewear for handling auth
function userMiddleware(req,res,next){
    const token=req.headers.authorizatioon;
       // Bearer asdas =>["bearer" "Asadas"] tar two value la split kela ahe 
       const words =token.split(" ");
       // tar words madhe index 1 wala phajie
       const jwtToken=words[1];
       const decodeValue=jwt.verify(jwtToken,JWT_SECRET);
       if(decodeValue.useername){
           next();
       }else{
         res.status(403).json({
           message:"you are not authenticate"
         })
       }
        
}

module.exports=userMiddleware;
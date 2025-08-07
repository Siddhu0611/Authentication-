const mongoose=require("mongoose")

//  Connect to mongoDB
// const connectDb = async() => {
//     try {
//         const mongoInstance = await ;
//         console.log("Connection Successful!");
//     } catch (error) {
//         console.log(error)
//     }
// }

mongoose.connect("mongodb://localhost:27017/DemoCourse2",{ 
    family: 4 
})
.then(()=>{
    console.log("Connection Successful!");
})

const AdminSchema= new mongoose.Schema({
    //  schema definition
    username:String,
    password:String
})

const UserSchema= new mongoose.Schema({
    //  schema definition
    username:String,
    password:String,
    purchasedCourses:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Course'

    }]
})

const CourseSchema= new mongoose.Schema({
    //  schema definition
    title:String,
    description:String,
    imageLink:String,
    price:Number
})

const Admin = mongoose.model('Admin',AdminSchema);
const User = mongoose.model('User',UserSchema);
const Course = mongoose.model('Course',CourseSchema);


module.exports={
    Admin,
    User,
    Course
}



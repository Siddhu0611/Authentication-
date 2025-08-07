const {Router}=require("express");
const userMiddleware=require("../middleware/admin");
const { User,Course } = require("../db");
const router=Router();

// user routes
router.post('/signup',(req,res)=>{
    // implement user signup logic
    const username=req.body.username;
    const password=req.body.password;

    User.create({
        username,
        password
    })
    res.json({
        message:"user create successfully"
    })
})

router.get('/courses',(req,res)=>{
    // implement listening all course  logic
    Course.find({

    })
    .then(function(response){
        res.json({
            courses:response
        })
    })

})


router.post('/courses/:courseId',userMiddleware,async(req,res)=>{
    // implement course purchased logic
    const courseId=req.params.courseId;
    const username=req.headers.username;
     await User.updateOne({
        username:username
    },{
        "$push":{
            purchasedCourses:courseId
        }
    })
    res.json({
        message:"purchased completed"
    })
})

router.get('/purchasedCourses',userMiddleware,async(req,res)=>{
    // implement fetching purchased course  logic
     await User.findOne({
        username:req.headers.username
    });
    Course.find({
        _id:{
            "$in":user.purchasedCourses
        }
    });
    res.json({
        courses:course
    })
})

module.exports=router;
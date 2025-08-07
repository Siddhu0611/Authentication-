const { Router } = require("express");
const { Admin, Course, User } = require("../db");
const adminMiddleware = require("../middleware/admin");
const router = Router();
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config");

// does not mean this handle the /signup endpiont
// it handles /admin/signup
// admin routes
router.post("/signup", (req, res) => {
  // implement admin signup logic
  const username = req.body.username;
  const password = req.body.password;
  // check if a user with this username alredy exists
  Admin.create({
    username: username,
    password: password,
  })
    .then(function () {
      res.json({
        msg: "Admin create successfully",
      });
    })
    .catch(function () {
      res.json({
        msg: "Admin not create ",
      });
    });
});
router.post("/signin", async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  const user = await User.find({
    password,
    username,
  });
  if (user) {
    const token = jwt.sign(
      {
        username,
      },
      JWT_SECRET
    );
    res.json({
      token,
    });
  } else {
    res.status(403).json({
      message: "incorrect emaail and pass",
    });
  }
});

router.post("/courses", adminMiddleware, async (req, res) => {
  // implement course creation logic
  const title = req.body.title;
  const description = req.body.description;
  const imageLink = req.body.imageLink;
  const price = req.body.price;
  // zod
  const newCourse = await Course.create({
    title,
    description,
    imageLink,
    price,
  });
  res.json({
    message: "course create sucessfully",
    CourseId: newCourse._id,
  });
});
router.get("/courses", adminMiddleware, (req, res) => {
  // implement fetching all course  logic
  Course.find({}).then(function (response) {
    res.json({
      courses: response,
    });
  });
});

module.exports = router;

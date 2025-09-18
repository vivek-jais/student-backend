const express =  require("express");

const {registerUserData,getAllStudents,getStudentByID,updateStudentByID} = require("../controllers/studentController")
const router = express.Router();


//POST : storing student data to Database
router.post("/register",registerUserData);



// //GET : Get all Students data stored in database
router.get("/all",getAllStudents);

// //GET: Get student bu rollno id
router.get("/student/:id",getStudentByID);

// //PUT: Update the data of student with roll_no as param
 router.put("/update/:id",updateStudentByID);


module.exports = router;



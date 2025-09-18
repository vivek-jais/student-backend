
const Students =  require("../models/Students")

const registerUserData= async (req,res)=>{
    try {
        console.log(req.body);
        
   const{name,roll_no,department,semester,hostel_name,food_preferences,menu} = req.body;
    
const uploadedData = await Students.create({
   name,roll_no,department,semester,hostel_name,food_preferences,menu
    });
   console.log(uploadedData);
   
    return res.status(200).json({
       uploadedData
    })
    } 
    catch (error) {
        return res.status(400).json({
           error :error.message
        })
    }
    
}

const getAllStudents = async(req,res)=>{
    try {
        const allStudents = await Students.find({});
        console.log(allStudents);

        return res.status(200).json({
            allStudents
        })
        
    } catch (error) {
        return res.status(400).json({
           error :error.message
        })
    }
}

const getStudentByID = async(req,res)=>{
    try {
      

    const student = await Students.findOne({roll_no:req.params.id});
    if(!student){
        res.stutus(401).json({
            message:`Student with RollNO:(${req.params.id}) not found`
        })
    }
    console.log(student);
    return res.status(200).json({
   student
    })
    
    } catch (error) {
        return res.status(400).json({
           error :error.message
        })
    }
}

const updateStudentByID = async(req,res)=>{
    try {
        const updateStudentFormData = req.body;
    const roll_no = req.params.id;
    const updatedStudent = await Students.findOneAndUpdate(
      {roll_no:roll_no},
      updateStudentFormData,
      {
        new: true,
      }
    );
    if (!updatedStudent) {
      res.status(404).json({
        success: false,
        message: "Student not found with this id",
      });
    }
    res.status(200).json({
      success: true,
      data: updatedStudent,
    });
    } catch (error) {
        
        return res.status(400).json({
           error :error.message
        })
    
    }
}

module.exports = {registerUserData,getAllStudents,getStudentByID,updateStudentByID}
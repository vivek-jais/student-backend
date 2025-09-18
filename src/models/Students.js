const mongoose = require("mongoose");

const MealSchema = new mongoose.Schema({
    meal_type : {
        type:String,
        enum:["Breakfast","Lunch","Snacks","Dinner"]
    },
    menu_rating:{
        type:Number,
        enum:[0,1,2,3,4,5],

    },
    veg_selections:[{type:String}],
    non_veg_selections:{
  type:[{String}],
  default:null,
    }

},
{ _id: false })

const StudentsSchema = new mongoose.Schema({

    name: {
        type:String,
        required:true,
    },
    roll_no :{
        type : Number,
        required:true       
    },
     semester:{
        type :Number,
        required:true,
    },
     department :{
        type :String,
        required:true, 
    },
     hostel_name :{
        type :String,
        required:true,
        
    },
    food_preferences:{
        type: String,
        enum:["VEG","NON-VEG"],
        default:"VEG"
    },
    
    menu:{
        type:MealSchema,
        default:{}
    }



},{timestamps:true})


module.exports = mongoose.model("Students",StudentsSchema);
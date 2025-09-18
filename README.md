## DEVISE-LAB Next Gen Hackathon 

# BACKEND

# STEPS

**Tech Stack** : 
Node.js - backend server
Express.js  - framework
MongoDB - Database to store file urls
Schema design and validation with ENUM other

**API Server FLOW**
1.server.js to run express app at port 8000

**ROUTES**
all routes in studentRoutes.js file

1.POST: /api/register ---> register the student data to Database
 
*Requst Format* 

{
    "name":"vivek",
    "roll_no":241210132,
    "semester":3,
    "department":"CSE",
    "hostel_name":"Douladhar",
    "food_preferences":"VEG",
    "menu":{
        "meal_type": "Breakfast",
        "menu_rating": 5,
        "veg_selections": ["Aloo","Paneer","Other"]
    }
}


3.GET : /api/all  --> get all students data with menu selection information from database

4.GET : /api/student/:id --> get specific student data with id:roll_no

5.PUT : /api/update/id --> update a specific value of student data using id :roll_no

**I can do much effective validation using **ZOD** but here time limit**

**API working well-->Connect with Frontend Enjoy!**




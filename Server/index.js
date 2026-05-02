process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";


let express = require('express');
let App = express();
let mongoose = require('mongoose');
require('dotenv').config();
let cors = require('cors');
let {adminRoute} = require('./App/routes/admin/adminRoute');
App.use(cors());

App.use(express.json());





const { adminauthModel } = require('./App/models/adminauthModel');
const { webRoute } = require('./App/routes/website/webRoute');


App.use('/admin',adminRoute);
App.use('/web',webRoute );



let path = require('path');
App.use('/uploads', express.static(path.join(__dirname, 'uploads')));


App.use('/uploads', express.static('uploads'));
App.use('/uploads/category', express.static('uploads/category'))
App.use('/uploads/slider', express.static('uploads/slider'))
App.use('/uploads/whychoose', express.static('uploads/whychoose'))
App.use('/uploads/testimonial', express.static('uploads/testimonial'))
App.use('/uploads/product', express.static('uploads/product'))






mongoose.connect(process.env.DBCONNECTION)
.then(async(res)=>{
    let checkAdmin = await adminauthModel.find()

if(checkAdmin.length == 0){
          await adminModel.insertOne(
        {
          
           adminEmail: process.env.ADMINEMAIL,
            adminPassword: process.env.ADMINPASSWORD

        }

          )


}




    App.listen(process.env.PORT,()=>{
        console.log("Server is running on port");
    });
}

)


// App.listen(process.env.PORT,()=>{
//     console.log("Server is running on port");
// });
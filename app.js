const express = require('express');
const mongoose = require('mongoose')
let products = require('./products')
let cors = require('cors')
const app = express()
const port = 3000
app.use(express.json())
app.use(cors())

let logging = (req,res,next) => {
  console.log("request is registered",req.method,Date.now());
  next();
}

app.use

app.use('/status',(req,res) => {
  res.json({msg:"server is active"})
})

//s2establish a connection between the application server 
//and the database server 
//connection string
let connection =async() =>{
  await mongoose.connect('mongodb+srv://tikatekrunali_db_user:krunali@cluster0.l227lyb.mongodb.net/')
}

//s3 create a schema 
//products 
let productsschema=new mongoose.Schema({
  title:{type:String,required:true},
  price:{type:Number,required:true},
  image:{type:String,required:true}
})

//s4create a model 
let productsmodel = mongoose.model('products',productsschema)

app.get('/products', (req, res) => {
  res.json(products)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
  connection();
  console.log("db is connected")

})


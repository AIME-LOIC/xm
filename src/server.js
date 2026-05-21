import db from "./src/config/db.js"
import express from 'express'

const app = express()


if(db){
app.listen(4000,()=>{
   console.log("server running on http://localhost:4000") 
})}
require('dotenv').config()
const express = require('express')
const app = express()


app.get('/', (req, res) => {
  res.send('<h1>Welcome to Js Backend development deployment!</h1>')
})
app.get("/login", (req, res)=>{
    res.send("welcome to login page <^^>")
})
app.put("/user", (req,res)=>{
    res.send("Got a put request.")
})
app.post("/post", (req, res)=>{
    res.send("Got  a post request.")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
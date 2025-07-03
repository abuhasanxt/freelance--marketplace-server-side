const express = require('express');
const cors = require('cors');
const app =express();
const port=process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.send('freelancer server is getting ')
})

app.listen(port,()=>{
    console.log(`freelancer server running on port ${port}`);
})
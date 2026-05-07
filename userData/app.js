const express=require('express');
const mongoose=require('mongoose');
const app=express();
app.use(express.json());

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});
mongoose.connect('mongodb://localhost:27017/userDB')
    .then(()=>console.log('Connected to MongoDB'))
        .catch(err=>{console.error('Could not connect to MongoDB', err); process.exit(1);});

app.get('/',(req,res)=>{
    res.json({message:'Welcome to User Management API'});
});

const userRoutes=require('./routes/routes');
app.use('/user', userRoutes);
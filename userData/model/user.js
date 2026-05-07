var mongoose=require('mongoose');
var userSchema=new mongoose.Schema({
    email:{
        type: String,
        required: true,
        unique: true
    },
    firstName:{
        type: String,
        default: ''
    },
    lastName:{
        type: String,
        default: ''
    },
    phone: String,
},
{
    versionKey: false,
});
module.exports=mongoose.model('User',userSchema);   
const UserModel=require('../model/user');

exports.create=async (req,res)=>{
    if(!req.body.email && !req.body.firstName && !req.body.lastName && !req.body.phone){
        return res.status(400).json({message:'Content can not be empty!'});
    }

    const user=new UserModel({
        email: req.body.email,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        phone: req.body.phone
    });

    await user.save().then(data=>{
        res.send({
            message:'User created successfully',
            user: data
        });
    }).catch(err=>{
        res.status(500).json(
            {
                message: err.message || 'Some error occurred while creating the user.'
            });
    });
};

exports.findAll=async (req,res)=>{
    try{
        const users=await UserModel.find();
        res.status(200).json(users);
    }catch(err){
        res.status(500).json({message: err.message || 'Some error occurred while retrieving users.'});
    }
};

exports.updateOne = async (req, res) => {
    if(req.body.email){
        return res.json({
            message: "Email cannot be updated"
        });
    }

    if (!req.body.firstName && !req.body.lastName && !req.body.phone) {
        return res.status(400).json({
            message: "Update data cannot be empty"
        });
    }


    try {
        const updatedUser = await UserModel.findOneAndUpdate(
            { email: req.params.email }, 
            {
                firstName: req.body.firstName,
                lastName: req.body.lastName,
                phone: req.body.phone
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found with this email"
            });
        }

        res.json({
            message: "User updated successfully",
            user: updatedUser
        });

    } catch (err) {
        res.status(500).json({
            message: err.message || "Error updating user"
        });
    }
};

exports.deleteOne = async (req, res) => {
    try {
        const deletedUser = await UserModel.findOneAndDelete({
            email: req.params.email
        });

        if (!deletedUser) {
            return res.status(404).json({
                message: "User not found with this email"
            });
        }

        res.json({
            message: "User deleted successfully",
            user: deletedUser
        });

    } catch (err) {
        res.status(500).json({
            message: err.message || "Error deleting user"
        });
    }
};

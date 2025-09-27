const User = require("../Model/UserModel");

const getAllUsers = async (req, res, next) => {
    let Users;

    // Get all Users
    try{

        users= await User.find();
    }catch (err) {
        console.log(err);
    }

    //  Not found
    if(!users){
        return res.status(404).json({message:"User not Found"});

    }

    // Display all Users
    return res.status(200).json({users});


};

// data insert
const addUsers = async (req, res, next) =>{

    const {name,gamil,age,address} = req.body;

    let users;

    try{
        users = new User ({name,gamil, age, address});
        await users.save();
    }catch (err) {
        console.log(err);
    }

    // don't insert users
    if (!users){
        return res.status(404).send({message:"unable to add users"})
    }

    return res.status(200).json({users});


}
exports.getAllUsers = getAllUsers;
exports.addUsers = addUsers;
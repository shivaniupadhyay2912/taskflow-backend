import User from "../model/user.model.js";
//import Task from "../model/task.model.js";
import generateToken from "../utils/generateToken.js";


export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please fill all fields"
        });
    }

    const userExist = await User.findOne({ email });

    if (userExist) {
        return res.status(400).json({
            message: "Email already exists"
        });
    }

    const newUser = await User.create({
        name,
        email,
        password
    });

    const token = generateToken(newUser._id);

//console.log("Generated Token:", token);

return res.status(201).json({
    message: "Account created",
    _id: newUser._id,
    name: newUser.name,
    email: newUser.email,
    token: token
})
    
}

export const loginUser=async(req,res)=>{
const {email,password}=req.body;

const user=await User.findOne({email}).select("+password")

if (!user){
    return res.status(404).json({
    message:"invalid email entered"
})
}

const isMatch=await user.matchPassword(password)
if(!isMatch){
    return res.status(400).json({
        message:"invalid password"
    })
}

return res.status(200).json({
    message:"user logges in",
     _id: user._id,
     name:user.name,
        email:user.email,
        
        token:generateToken(user._id)
})
}


export const getMe=(req,res)=>{
    res.status(200).json(req.user)

}

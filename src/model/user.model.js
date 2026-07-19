// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";

// const userSchema=new mongoose.Schema({
//     name:{
//         type:String,
//         required:[true, "Name is required"],
//         trim:true

//     },
//     email:{
//         type:String,
//         required:[true, "Email is required"],
//         unique:true,
//         lowercase:true,
//         trim:true
//     },
//     password:{
//         type:String,
//         required:[true, "Password is required"],
//         minlength:[8,"password must conatin  8 characters"],
//         select:false
//     }
// })

// userSchema.pre("save", async function () {

//     if (!this.isModified("password")) {
//         return;
//     }

//     const salt = await bcrypt.genSalt(10);
//     this.password = await bcrypt.hash(this.password, salt);
// })

// userSchema.methods.matchPassword=async function (enteredPassword){
//     const compare= await bcrypt.compare(enteredPassword,this.password)
    
//     return compare;
// }
//         const User=mongoose.model("User",userSchema);
//         export default User;

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [8, "Password must contain 8 characters"],
            select: false
        }
    },
    {
        timestamps: true
    }
);


// Hash password before saving
userSchema.pre("save", async function () {

    // If password is not changed, don't hash again
    if (!this.isModified("password")) {
        return;
    }

    const salt = await bcrypt.genSalt(10);

    this.password = await bcrypt.hash(
        this.password,
        salt
    );
});


// Compare entered password with hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {

    return await bcrypt.compare(
        enteredPassword,
        this.password
    );
};


const User = mongoose.model("User", userSchema);

export default User;
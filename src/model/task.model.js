// import mongoose from "mongoose";

// const taskSchema = new mongoose.Schema({
//     title: {
//         type: String,
//         required:true
//     },
//     description: {
//         type: String,
//         required:true
//     },
//     dueDate: {
//         type: Date,
      

//     },

//     priority:{

//         type: String,
//         enum: ["low", "medium", "high"],
//         default: "medium"
//     },

//     category:{
//         type: String,
//         default : "general",
//         trim:true

//     },
//     status:{

//         type: String,
//         enum:["TO-DO","In Progress","Done"],
//         default:"TO-DO"



//     },
//     completed:{
//         type:Boolean,



//     },

//     user:{
//         type:mongoose.Schema.Types.ObjectId,
//         ref:"User",
//         required:true
//     }


//     })

//     const Task=mongoose.model("Task",taskSchema);
//     export default Task;

import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        dueDate: {
            type: Date
        },

        priority: {
            type: String,
            enum: ["low", "medium", "high"],
            default: "medium"
        },

        category: {
            type: String,
            default: "general",
            trim: true
        },

        status: {
            type: String,
            enum: ["TO-DO", "In Progress", "Done"],
            default: "TO-DO"
        },

        completed: {
    type: Boolean,
    default: false
},

isDeleted: {
    type: Boolean,
    default: false
},

deletedAt: {
    type: Date,
    default: null
},

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Task = mongoose.model("Task", taskSchema);

export default Task;
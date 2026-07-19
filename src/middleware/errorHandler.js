// const errorHandler=(err,req,res,next)=>{


//     let statusCode=res.statusCode===200?500:res.statusCode

//     if(err.name==="CasteError"&& err.kind==="ObjectId"){
//         statusCode==404;
//         message:"resource not found"
//     }

//     if (err.name==="validationError"){
//         statusCode=400
//         message:Object.values(err.errors)
//         .map((e)=>e.message)
//         .join(" , ")
//     }

//     if (err.code===11000){
//         statuscode=400;
//         message:"Duplicate email entered"
//     }
// }
// export default errorHandler

const errorHandler = (err, req, res, next) => {
    let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    let message = err.message || "Server Error";

    // Invalid MongoDB ObjectId
    if (err.name === "CastError") {
        statusCode = 404;
        message = "Resource not found";
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
        statusCode = 400;

        message = Object.values(err.errors)
            .map((error) => error.message)
            .join(", ");
    }

    // Duplicate value, for example duplicate email
    if (err.code === 11000) {
        statusCode = 400;
        message = "Duplicate value entered";
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

export default errorHandler;
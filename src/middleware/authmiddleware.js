import jwt from "jsonwebtoken";
import User from "../model/user.model.js";

const protect = async (req, res, next) => {
    let token;

    // Read Authorization header
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer ")
    ) {
        try {
            // Bearer TOKEN
            token = req.headers.authorization.split(" ")[1];

            // Verify token
            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET_KEY
            );

            // Find user
            req.user = await User.findById(decoded.id).select("-password");

            if (!req.user) {
                return res.status(401).json({
                    message: "User not found"
                });
            }

            // Continue to getMe controller
            return next();

        } catch (error) {
            return res.status(401).json({
                message: "Invalid or expired token"
            });
        }
    } else {
        return res.status(401).json({
            message: "Not authorized, no token"
        });
    }
};

export default protect;
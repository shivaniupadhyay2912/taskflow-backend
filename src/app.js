import express from "express";
import cors from "cors";

import authRoutes from "./routes/authroutes.js";
import taskRoutes from "./routes/taskRoutes.js";

import notFound from "./middleware/NotFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

/* =========================
   CORS Configuration
========================= */

const removeTrailingSlash = (url) => {
    return url?.trim().replace(/\/$/, "");
};

const allowedOrigins = [
    "http://localhost:5173",
    removeTrailingSlash(process.env.FRONTEND_URL),
].filter(Boolean);

const corsOptions = {
    origin: (origin, callback) => {
        // Allow Postman and server-to-server requests
        if (!origin) {
            return callback(null, true);
        }

        const normalizedOrigin = removeTrailingSlash(origin);

        if (allowedOrigins.includes(normalizedOrigin)) {
            return callback(null, true);
        }

        console.log("Blocked by CORS:", origin);
        console.log("Allowed origins:", allowedOrigins);

        return callback(new Error("Not allowed by CORS"));
    },

    methods: [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS",
    ],

    allowedHeaders: [
        "Content-Type",
        "Authorization",
    ],
};

app.use(cors(corsOptions));

/* =========================
   Middleware
========================= */

app.use(express.json());

/* =========================
   Test Route
========================= */

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "TaskFlow API is running",
    });
});

/* =========================
   API Routes
========================= */

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

/* =========================
   Error Middleware
========================= */

app.use(notFound);
app.use(errorHandler);

export default app;
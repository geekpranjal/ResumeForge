const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true
}))

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

// Global Error Handler Middleware
app.use((err, req, res, next) => {
    console.error("Unhandled Error:", err)
    
    // Handle Multer filesize limit error cleanly
    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
            message: "File exceeds 5MB size limit. Please upload a smaller file."
        })
    }
    
    const statusCode = err.statusCode || 500
    res.status(statusCode).json({
        message: err.message || "An unexpected error occurred on the server.",
        error: process.env.NODE_ENV === "production" ? undefined : err.stack
    })
})

module.exports = app
import express from 'express'
import dotenv from 'dotenv'
import connectDb from './config/db.js'
import dns from 'dns'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import authRouter from './routes/auth.routes.js'
dns.setServers(['8.8.8.8', '8.8.4.4']);
dotenv.config()

const app = express();

const port = process.env.PORT || 5000

app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use(cookieParser())

app.use("/api/auth", authRouter)
app.listen(port, async () => {
    await connectDb()
    console.log("Server started at", port);

})
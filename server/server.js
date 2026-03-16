import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/authRoutes.js'
import { connectDB } from './db/mongoose.js'

dotenv.config()
const PORT = process.env.PORT || 5000

const app = express()
connectDB()
app.use(cors())
app.use(express.json())

app.use('/api/auth/', authRoutes)

app.listen(PORT, () => {
    console.log('server is running on port',PORT)
})
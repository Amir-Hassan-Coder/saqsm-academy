import express    from 'express'
import cors       from 'cors'
import dotenv     from 'dotenv'
import cookieParser from 'cookie-parser'
import connectDB  from './config/db.js'

import newsRoutes        from './routes/newsRoutes.js'
import publicationRoutes from './routes/publicationRoutes.js'
import teamRoutes        from './routes/teamRoutes.js'
import authRoutes        from './routes/authRoutes.js'

dotenv.config()
connectDB()

const app = express()

/* ── Middleware ── */
app.use(cors({
  origin:      'http://localhost:5173',  // React app
  credentials: true,                     // Cookies allow karo
}))
app.use(express.json())
app.use(cookieParser())

/* ── Test Route ── */
app.get('/', (req, res) => {
  res.json({
    message: '✅ SAQSM Academy API is running!',
    version: '1.0.0',
  })
})

/* ── API Routes ── */
app.use('/api/auth',         authRoutes)
app.use('/api/news',         newsRoutes)
app.use('/api/publications', publicationRoutes)
app.use('/api/team',         teamRoutes)

/* ── 404 Handler ── */
app.use((req, res) => {
  res.status(404).json({ message: '❌ Route not found' })
})

/* ── Global Error Handler ── */
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: '❌ Server Error', error: err.message })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
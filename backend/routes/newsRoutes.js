import express from 'express'
import {
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
} from '../controllers/newsController.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

/* ── Public Routes ── */
router.get('/',    getAllNews)
router.get('/:id', getNewsById)

/* ── Protected Routes (login zaruri) ── */
router.post('/',    authMiddleware, createNews)
router.put('/:id',  authMiddleware, updateNews)
router.delete('/:id', authMiddleware, deleteNews)

export default router
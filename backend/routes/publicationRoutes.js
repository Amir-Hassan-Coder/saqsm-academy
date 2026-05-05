import express from 'express'
import {
  getAllPublications,
  getPublicationById,
  createPublication,
  updatePublication,
  deletePublication,
} from '../controllers/publicationController.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

/* ── Public Routes ── */
router.get('/',    getAllPublications)
router.get('/:id', getPublicationById)

/* ── Protected Routes ── */
router.post('/',      authMiddleware, createPublication)
router.put('/:id',    authMiddleware, updatePublication)
router.delete('/:id', authMiddleware, deletePublication)

export default router
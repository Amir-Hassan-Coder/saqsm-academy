import express from 'express'
import {
  getAllTeamMembers,
  getTeamMemberById,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from '../controllers/teamController.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

/* ── Public Routes ── */
router.get('/',    getAllTeamMembers)
router.get('/:id', getTeamMemberById)

/* ── Protected Routes ── */
router.post('/',      authMiddleware, createTeamMember)
router.put('/:id',    authMiddleware, updateTeamMember)
router.delete('/:id', authMiddleware, deleteTeamMember)

export default router
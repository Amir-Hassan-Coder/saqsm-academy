import TeamMember from '../models/TeamMember.js'

/* ─────────────────────────────
   GET  /api/team
───────────────────────────── */
export const getAllTeamMembers = async (req, res) => {
  try {
    const members = await TeamMember.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count:   members.length,
      data:    members,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to fetch team members',
      error:   error.message,
    })
  }
}

/* ─────────────────────────────
   GET  /api/team/:id
───────────────────────────── */
export const getTeamMemberById = async (req, res) => {
  try {
    const member = await TeamMember.findById(req.params.id)

    if (!member) {
      return res.status(404).json({
        success: false,
        message: '❌ Team member not found',
      })
    }

    res.status(200).json({
      success: true,
      data:    member,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to fetch team member',
      error:   error.message,
    })
  }
}

/* ─────────────────────────────
   POST  /api/team
───────────────────────────── */
export const createTeamMember = async (req, res) => {
  try {
    const { name, role, initials, expertise, university, memberType, degree } = req.body

    if (!name || !role) {
      return res.status(400).json({
        success: false,
        message: '❌ Name and role are required',
      })
    }

    const member = await TeamMember.create({
      name,
      role,
      initials,
      expertise,
      university,
      memberType,
      degree,
    })

    res.status(201).json({
      success: true,
      message: '✅ Team member created successfully',
      data:    member,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to create team member',
      error:   error.message,
    })
  }
}

/* ─────────────────────────────
   PUT  /api/team/:id
───────────────────────────── */
export const updateTeamMember = async (req, res) => {
  try {
    const member = await TeamMember.findById(req.params.id)

    if (!member) {
      return res.status(404).json({
        success: false,
        message: '❌ Team member not found',
      })
    }

    const updated = await TeamMember.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    res.status(200).json({
      success: true,
      message: '✅ Team member updated successfully',
      data:    updated,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to update team member',
      error:   error.message,
    })
  }
}

/* ─────────────────────────────
   DELETE  /api/team/:id
───────────────────────────── */
export const deleteTeamMember = async (req, res) => {
  try {
    const member = await TeamMember.findById(req.params.id)

    if (!member) {
      return res.status(404).json({
        success: false,
        message: '❌ Team member not found',
      })
    }

    await TeamMember.findByIdAndDelete(req.params.id)

    res.status(200).json({
      success: true,
      message: '✅ Team member deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to delete team member',
      error:   error.message,
    })
  }
}
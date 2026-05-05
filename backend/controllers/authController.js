/* ─────────────────────────────
   POST /api/auth/login
   Cookie set karo
───────────────────────────── */
export const login = (req, res) => {
  try {
    const { password } = req.body

    if (!password) {
      return res.status(400).json({
        success: false,
        message: '❌ Password is required',
      })
    }

    if (password !== process.env.ADMIN_SECRET) {
      return res.status(403).json({
        success: false,
        message: '❌ Invalid password',
      })
    }

    /* ✅ Cookie set karo */
    res.cookie('adminToken', process.env.ADMIN_SECRET, {
      httpOnly: true,   // JS se access nahi hoga
      secure:   false,  // Production mein true karna
      sameSite: 'lax',
      maxAge:   24 * 60 * 60 * 1000, // 1 din
    })

    res.status(200).json({
      success: true,
      message: '✅ Login successful',
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Login error',
      error:   error.message,
    })
  }
}

/* ─────────────────────────────
   POST /api/auth/logout
   Cookie delete karo
───────────────────────────── */
export const logout = (req, res) => {
  res.clearCookie('adminToken')
  res.status(200).json({
    success: true,
    message: '✅ Logged out successfully',
  })
}

/* ─────────────────────────────
   GET /api/auth/check
   Login check karo
───────────────────────────── */
export const checkAuth = (req, res) => {
  const token = req.cookies?.adminToken

  if (!token || token !== process.env.ADMIN_SECRET) {
    return res.status(401).json({
      success:   false,
      loggedIn:  false,
      message:   '❌ Not logged in',
    })
  }

  res.status(200).json({
    success:  true,
    loggedIn: true,
    message:  '✅ Logged in',
  })
}
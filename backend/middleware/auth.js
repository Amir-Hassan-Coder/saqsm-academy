const authMiddleware = (req, res, next) => {
  try {
    /* Cookie mein se admin token lo */
    const token = req.cookies?.adminToken

    if (!token) {
      return res.status(401).json({
        success: false,
        message: '❌ Access denied. Please login first.',
      })
    }

    if (token !== process.env.ADMIN_SECRET) {
      return res.status(403).json({
        success: false,
        message: '❌ Access denied. Invalid token.',
      })
    }

    /* Sab theek hai — aage jao */
    next()

  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Auth middleware error',
      error:   error.message,
    })
  }
}

export default authMiddleware
import News from '../models/News.js'

/* ─────────────────────────────
   GET  /api/news
   Public — sab news lao
───────────────────────────── */
export const getAllNews = async (req, res) => {
  try {
    const news = await News.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count:   news.length,
      data:    news,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to fetch news',
      error:   error.message,
    })
  }
}

/* ─────────────────────────────
   GET  /api/news/:id
   Public — ek news lao
───────────────────────────── */
export const getNewsById = async (req, res) => {
  try {
    const news = await News.findById(req.params.id)

    if (!news) {
      return res.status(404).json({
        success: false,
        message: '❌ News not found',
      })
    }

    res.status(200).json({
      success: true,
      data:    news,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to fetch news',
      error:   error.message,
    })
  }
}

/* ─────────────────────────────
   POST  /api/news
   Protected — nayi news banao
───────────────────────────── */
export const createNews = async (req, res) => {
  try {
    const { title, category, excerpt, date, image } = req.body

    if (!title || !excerpt) {
      return res.status(400).json({
        success: false,
        message: '❌ Title and excerpt are required',
      })
    }

    const news = await News.create({
      title,
      category,
      excerpt,
      date,
      image,
    })

    res.status(201).json({
      success: true,
      message: '✅ News created successfully',
      data:    news,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to create news',
      error:   error.message,
    })
  }
}

/* ─────────────────────────────
   PUT  /api/news/:id
   Protected — news update karo
───────────────────────────── */
export const updateNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id)

    if (!news) {
      return res.status(404).json({
        success: false,
        message: '❌ News not found',
      })
    }

    const updated = await News.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    res.status(200).json({
      success: true,
      message: '✅ News updated successfully',
      data:    updated,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to update news',
      error:   error.message,
    })
  }
}

/* ─────────────────────────────
   DELETE  /api/news/:id
   Protected — news delete karo
───────────────────────────── */
export const deleteNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id)

    if (!news) {
      return res.status(404).json({
        success: false,
        message: '❌ News not found',
      })
    }

    await News.findByIdAndDelete(req.params.id)

    res.status(200).json({
      success: true,
      message: '✅ News deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to delete news',
      error:   error.message,
    })
  }
}
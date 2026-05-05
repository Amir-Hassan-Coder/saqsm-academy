import Publication from '../models/Publication.js'

/* ─────────────────────────────
   GET  /api/publications
───────────────────────────── */
export const getAllPublications = async (req, res) => {
  try {
    const publications = await Publication.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count:   publications.length,
      data:    publications,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to fetch publications',
      error:   error.message,
    })
  }
}

/* ─────────────────────────────
   GET  /api/publications/:id
───────────────────────────── */
export const getPublicationById = async (req, res) => {
  try {
    const publication = await Publication.findById(req.params.id)

    if (!publication) {
      return res.status(404).json({
        success: false,
        message: '❌ Publication not found',
      })
    }

    res.status(200).json({
      success: true,
      data:    publication,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to fetch publication',
      error:   error.message,
    })
  }
}

/* ─────────────────────────────
   POST  /api/publications
───────────────────────────── */
export const createPublication = async (req, res) => {
  try {
    const { title, journal, year, link } = req.body

    if (!title || !journal) {
      return res.status(400).json({
        success: false,
        message: '❌ Title and journal are required',
      })
    }

    const publication = await Publication.create({
      title,
      journal,
      year,
      link,
    })

    res.status(201).json({
      success: true,
      message: '✅ Publication created successfully',
      data:    publication,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to create publication',
      error:   error.message,
    })
  }
}

/* ─────────────────────────────
   PUT  /api/publications/:id
───────────────────────────── */
export const updatePublication = async (req, res) => {
  try {
    const publication = await Publication.findById(req.params.id)

    if (!publication) {
      return res.status(404).json({
        success: false,
        message: '❌ Publication not found',
      })
    }

    const updated = await Publication.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    res.status(200).json({
      success: true,
      message: '✅ Publication updated successfully',
      data:    updated,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to update publication',
      error:   error.message,
    })
  }
}

/* ─────────────────────────────
   DELETE  /api/publications/:id
───────────────────────────── */
export const deletePublication = async (req, res) => {
  try {
    const publication = await Publication.findById(req.params.id)

    if (!publication) {
      return res.status(404).json({
        success: false,
        message: '❌ Publication not found',
      })
    }

    await Publication.findByIdAndDelete(req.params.id)

    res.status(200).json({
      success: true,
      message: '✅ Publication deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Failed to delete publication',
      error:   error.message,
    })
  }
}
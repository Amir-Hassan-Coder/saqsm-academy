import mongoose from 'mongoose'

const publicationSchema = new mongoose.Schema(
  {
    title: {
      type:     String,
      required: [true, 'Title is required'],
      trim:     true,
    },
    journal: {
      type:     String,
      required: [true, 'Journal name is required'],
      trim:     true,
    },
    year: {
      type:    String,
      trim:    true,
      default: '',
    },
    link: {
      type:    String,
      trim:    true,
      default: '#',
    },
  },
  { timestamps: true }
)

export default mongoose.model('Publication', publicationSchema)
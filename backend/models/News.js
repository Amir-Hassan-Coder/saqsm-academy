import mongoose from 'mongoose'

const newsSchema = new mongoose.Schema(
  {
    title: {
      type:     String,
      required: [true, 'Title is required'],
      trim:     true,
    },
    category: {
      type:    String,
      enum:    ['research', 'opportunities', 'workshops'],
      default: 'research',
    },
    excerpt: {
      type:     String,
      required: [true, 'Excerpt is required'],
      trim:     true,
    },
    date: {
      type:    String,
      trim:    true,
      default: '',
    },
    image: {
      type:    String,
      default: '',
    },
  },
  { timestamps: true }
)

export default mongoose.model('News', newsSchema)
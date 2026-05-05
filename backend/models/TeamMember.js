import mongoose from 'mongoose'

const teamMemberSchema = new mongoose.Schema(
  {
    name: {
      type:     String,
      required: [true, 'Name is required'],
      trim:     true,
    },
    role: {
      type:     String,
      required: [true, 'Role is required'],
      trim:     true,
    },
    initials: {
      type:    String,
      trim:    true,
      default: '',
    },
    expertise: {
      type:    String,
      trim:    true,
      default: '',
    },
    university: {
      type:    String,
      trim:    true,
      default: '',
    },
    memberType: {
      type:    String,
      enum:    ['core', 'collaborator', 'scholar'],
      default: 'core',
    },
    degree: {
      type:    String,
      trim:    true,
      default: '',
    },
  },
  { timestamps: true }
)

export default mongoose.model('TeamMember', teamMemberSchema)
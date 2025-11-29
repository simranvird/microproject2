import mongoose from 'mongoose';

const lectureSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Lecture title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters']
  },
  lecturer: {
    type: String,
    required: [true, 'Lecturer name is required'],
    trim: true
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true
  },
  duration: {
    type: Number,
    required: [true, 'Duration is required'],
    min: [0, 'Duration must be a positive number']
  },
  date: {
    type: Date,
    default: Date.now
  },
  type: {
    type: String,
    enum: ['Online', 'In-person', 'Hybrid'],
    default: 'In-person'
  },
  attendees: {
    type: Number,
    min: [0, 'Attendees cannot be negative'],
    default: 0
  }
}, {
  timestamps: true
});

const Lecture = mongoose.model('Lecture', lectureSchema);
export default Lecture;

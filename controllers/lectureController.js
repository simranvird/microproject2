import Lecture from '../models/lectureModel.js';

// CREATE
export const createLecture = async (req, res) => {
  try {
    const lecture = new Lecture(req.body);
    const saved = await lecture.save();
    return res.status(201).json(saved);
  } catch (error) {
    // Mongoose validation errors typically appear in error.errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ message: 'Validation error', errors: messages });
    }
    return res.status(500).json({ message: error.message });
  }
};

// (Optional) simple READ all - useful for quick checks
export const getLectures = async (req, res) => {
  try {
    const list = await Lecture.find().sort({ date: -1 });
    return res.json(list);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

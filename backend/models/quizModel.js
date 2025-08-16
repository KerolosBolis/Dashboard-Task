import mongoose from 'mongoose';

const quizSchema = new mongoose.Schema({
  title: String,
  description: String,
  date: Date,
});

const Quiz = mongoose.model('quizzes', quizSchema);
export default Quiz;  // <-- use export default

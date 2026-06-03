// backend/routes/quizzes.js
const router = require('express').Router();
const Quiz = require('../models/Quiz');
const auth = require('../middleware/auth');

// Get all quizzes (public)
router.get('/', async (req, res) => {
  try {
    const quizzes = await Quiz.find().select('title description questions createdAt').lean();
    const quizzesWithCount = quizzes.map(quiz => ({
      _id: quiz._id,
      title: quiz.title,
      description: quiz.description,
      questionCount: quiz.questions.length,
      createdAt: quiz.createdAt
    }));
    res.json(quizzesWithCount);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single quiz for taking (without correct answers)
router.get('/:id/take', async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    
    const questionsWithoutAnswers = quiz.questions.map(q => ({
      text: q.text,
      options: q.options,
      _id: q._id
    }));
    
    res.json({
      _id: quiz._id,
      title: quiz.title,
      description: quiz.description,
      questions: questionsWithoutAnswers
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Submit quiz answers and get results
router.post('/:id/submit', auth, async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    
    const { answers } = req.body; // answers: array of selected option indices
    if (!answers || answers.length !== quiz.questions.length) {
      return res.status(400).json({ message: 'Invalid answers format' });
    }
    
    let score = 0;
    const questionResults = quiz.questions.map((question, idx) => {
      const userAnswer = answers[idx];
      const isCorrect = userAnswer === question.correctAnswer;
      if (isCorrect) score++;
      return {
        questionText: question.text,
        userAnswerText: question.options[userAnswer] || 'Not answered',
        correctAnswerText: question.options[question.correctAnswer],
        isCorrect,
        userAnswerIndex: userAnswer,
        correctAnswerIndex: question.correctAnswer
      };
    });
    
    res.json({
      score,
      total: quiz.questions.length,
      percentage: (score / quiz.questions.length) * 100,
      questionResults
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a new quiz (authenticated)
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, questions } = req.body;
    
    if (!title || !questions || questions.length === 0) {
      return res.status(400).json({ message: 'Title and at least one question required' });
    }
    
    const quiz = new Quiz({
      title,
      description: description || '',
      owner: req.user.id,
      questions
    });
    
    await quiz.save();
    res.status(201).json({ message: 'Quiz created successfully', quizId: quiz._id });
  } catch (err) {
    res.status(500).json({ message: 'Server error: ' + err.message });
  }
});

module.exports = router;
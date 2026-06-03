// frontend/src/pages/QuizList.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const QuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      const res = await api.get('/quizzes');
      setQuizzes(res.data);
    } catch (err) {
      setError('Failed to load quizzes');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-10">Loading quizzes...</div>;
  if (error) return <div className="text-center py-10 text-red-600">{error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Available Quizzes</h1>
      
      {quizzes.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-600">No quizzes available yet. Be the first to create one!</p>
          <Link to="/create-quiz" className="btn-primary inline-block mt-4">Create a Quiz</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <div key={quiz._id} className="card hover:shadow-lg transition">
              <h2 className="text-xl font-bold mb-2">{quiz.title}</h2>
              <p className="text-gray-600 mb-2">{quiz.description || 'No description'}</p>
              <p className="text-sm text-gray-500 mb-4">{quiz.questionCount} questions</p>
              <Link to={`/take-quiz/${quiz._id}`} className="btn-primary inline-block text-sm">
                Take Quiz →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuizList;
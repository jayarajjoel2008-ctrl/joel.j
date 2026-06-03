// frontend/src/pages/QuizResult.jsx
import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const QuizResult = () => {
  const location = useLocation();
  const { result, quizTitle } = location.state || {};

  if (!result) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p>No quiz results found.</p>
        <Link to="/quiz-list" className="btn-primary inline-block mt-4">Browse Quizzes</Link>
      </div>
    );
  }

  const { score, total, percentage, questionResults } = result;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="card mb-6 text-center">
        <h1 className="text-3xl font-bold mb-2">Quiz Complete!</h1>
        <h2 className="text-xl text-gray-600 mb-4">{quizTitle}</h2>
        
        <div className="inline-block bg-blue-100 rounded-full px-6 py-3 mb-4">
          <span className="text-3xl font-bold text-blue-700">{percentage.toFixed(0)}%</span>
        </div>
        
        <p className="text-lg mb-2">
          You scored <strong>{score}</strong> out of <strong>{total}</strong>
        </p>
        <p className="text-gray-600 mb-6">
          {percentage >= 70 ? '🎉 Great job!' : percentage >= 50 ? '👍 Good effort!' : '📚 Keep practicing!'}
        </p>
        
        <Link to="/quiz-list" className="btn-primary inline-block mr-3">
          Take Another Quiz
        </Link>
        <Link to="/" className="btn-secondary inline-block">
          Go Home
        </Link>
      </div>

      <div className="card">
        <h2 className="text-2xl font-bold mb-4">Detailed Results</h2>
        <div className="space-y-4">
          {questionResults.map((q, idx) => (
            <div key={idx} className="border-b pb-4 last:border-0">
              <div className="flex items-start gap-2">
                <div className="flex-shrink-0 mt-1">
                  {q.isCorrect ? (
                    <span className="text-green-600 text-xl">✓</span>
                  ) : (
                    <span className="text-red-600 text-xl">✗</span>
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-semibold mb-1">{q.questionText}</p>
                  <p className="text-sm">
                    <span className="text-gray-600">Your answer: </span>
                    <span className={q.isCorrect ? 'text-green-700' : 'text-red-700'}>
                      {q.userAnswerText}
                    </span>
                  </p>
                  {!q.isCorrect && (
                    <p className="text-sm text-green-700">
                      Correct answer: {q.correctAnswerText}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizResult;
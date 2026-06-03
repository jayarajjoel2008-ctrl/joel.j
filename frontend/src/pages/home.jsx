// frontend/src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/authcontext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">Welcome to QuizMaker</h1>
        <p className="text-xl text-gray-600">Create, share, and take quizzes - test your knowledge!</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Link to="/create-quiz" className="card hover:shadow-lg transition text-center group">
          <div className="text-5xl mb-4">📝</div>
          <h2 className="text-2xl font-semibold mb-2 group-hover:text-blue-600">Create a Quiz</h2>
          <p className="text-gray-600">Design your own quiz with multiple-choice questions. Add questions, set correct answers, and share with others.</p>
        </Link>

        <Link to="/quiz-list" className="card hover:shadow-lg transition text-center group">
          <div className="text-5xl mb-4">📚</div>
          <h2 className="text-2xl font-semibold mb-2 group-hover:text-blue-600">Take a Quiz</h2>
          <p className="text-gray-600">Browse available quizzes, test your knowledge, and get instant results with correct answers.</p>
        </Link>
      </div>

      {!user && (
        <div className="text-center mt-12 p-6 bg-blue-50 rounded-lg max-w-2xl mx-auto">
          <p className="text-gray-700 mb-4">Sign up to create your own quizzes and track your progress!</p>
          <Link to="/register" className="btn-primary inline-block">Get Started</Link>
        </div>
      )}
    </div>
  );
};

export default Home;
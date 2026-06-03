// frontend/src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../contexts/authcontext';
import Navbar from '../components/navbar';
import PrivateRoute from '../components/privateroutes';
import Home from './home';
import Login from './login';
import Register from './register';
import CreateQuiz from './create';
import QuizList from './quizlist';
import TakeQuiz from './takequiz';
import QuizResult from './quizresult';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/quiz-list" element={<QuizList />} />
              <Route path="/take-quiz/:id" element={<TakeQuiz />} />
              <Route path="/quiz-result" element={<QuizResult />} />
              <Route
                path="/create-quiz"
                element={
                  <PrivateRoute>
                    <CreateQuiz />
                  </PrivateRoute>
                }
              />
            </Routes>
          </main>
          <footer className="bg-gray-800 text-white text-center py-4 mt-8">
            <p>© 2026 QuizMaker - Create and take quizzes online</p>
          </footer>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
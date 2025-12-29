import { useState } from 'react';
import './App.scss'
import HomePage from './components/HomePage';
import Login from './components/Login';
import Register from './components/Register';
import { getStoredUser } from './api/auth';

function App() {

  const [isLogin, setIsLogin] = useState(true);
  const [currentUser, setCurrentUser] = useState(getStoredUser());
  const handleLogin = (user) => {
    setCurrentUser(user);
  };
  const handleRegister = (user) => {
    setCurrentUser(user);
  };
  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
        {currentUser ? (
          <HomePage user={currentUser} onLogout={handleLogout} />
        ) : isLogin ? (
          <Login onSwitch={() => setIsLogin(false)} onLogin={handleLogin} />
        ) : (
          <Register onSwitch={() => setIsLogin(true)} onRegister={handleRegister} />
        )}
      </div>

    </>
  )
}

export default App

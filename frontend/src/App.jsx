import React, { useState, useEffect } from 'react';
import LoginForm from './components/LoginForm';
import MovieList from './components/MovieList';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const handleLogin = (newToken) => {
    setToken(newToken);
    localStorage.setItem('token', newToken);
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('token');
  };

  return (
    <div className="App">
      {token ? (
        <>
          <button onClick={handleLogout}>Logout</button>
          <MovieList />
        </>
      ) : (
        <LoginForm onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;

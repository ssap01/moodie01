
import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import CursorFollower from './components/CursorFollower';
import Home from './pages/Home';
import Login from './pages/Login';
import MyPage from './pages/MyPage';
import Admin from './pages/Admin';
import MovieModal from './components/MovieModal';
import SurveyModal from './components/SurveyModal';
import AIChatbot from './components/AIChatbot';
import { Page, Movie, User } from './types';
import { MOCK_MOVIES } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('HOME');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [showSurvey, setShowSurvey] = useState(false);

  const handleLogin = (email: string) => {
    setIsLoggedIn(true);
    const user: User = {
      id: '1',
      name: 'Julian',
      email: email,
      preferences: [],
      likedMovies: [],
      ratedMovies: [],
      lastLogin: new Date().toISOString(),
      loginCount: 5,
    };
    setCurrentUser(user);
    if (user.preferences.length === 0) {
      setShowSurvey(true);
    }
    setCurrentPage('HOME');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentPage('HOME');
  };

  const handleSurveyComplete = (prefs: string[]) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, preferences: prefs });
    }
    setShowSurvey(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'HOME':
        return <Home isLoggedIn={isLoggedIn} onSelectMovie={setSelectedMovie} userPrefs={currentUser?.preferences || []} />;
      case 'LOGIN':
        return <Login onLogin={handleLogin} />;
      case 'MYPAGE':
        return currentUser ? <MyPage user={currentUser} onSelectMovie={setSelectedMovie} /> : <Login onLogin={handleLogin} />;
      case 'ADMIN':
        return <Admin />;
      default:
        return <Home isLoggedIn={isLoggedIn} onSelectMovie={setSelectedMovie} userPrefs={currentUser?.preferences || []} />;
    }
  };

  return (
    <div className="min-h-screen selection:bg-black selection:text-[#D8D5CF]">
      <CursorFollower />
      <Navbar onNavigate={setCurrentPage} isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      
      <main className="pt-20">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="py-24 px-8 border-t border-black/5 text-[10px] tracking-[0.3em] uppercase opacity-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>© 2024 Moodie Cinema. All Rights Reserved.</div>
          <div className="flex gap-12">
            <button className="hover:opacity-100 transition-opacity">Contact</button>
            <button className="hover:opacity-100 transition-opacity">Privacy Policy</button>
            <button className="hover:opacity-100 transition-opacity">Terms of Art</button>
          </div>
        </div>
      </footer>

      {/* Overlays */}
      {selectedMovie && (
        <MovieModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
          isLoggedIn={isLoggedIn} 
        />
      )}
      
      {showSurvey && (
        <SurveyModal onComplete={handleSurveyComplete} />
      )}

      {/* AI Chatbot is now visible for all observers, providing curated guidance */}
      <AIChatbot userPrefs={currentUser?.preferences || []} />
    </div>
  );
};

export default App;

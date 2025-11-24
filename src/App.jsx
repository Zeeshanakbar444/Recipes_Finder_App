import { Provider } from 'react-redux';
import { store } from './store/store';
import SearchBar from './components/SearchBar';
import RecipeGrid from './components/RecipeGrid';
import RecipeDetail from './components/RecipeDetail';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <header className="app-header">
          <div className="container">
            <div className="header-content">
              <div className="logo-section">
                <div className="logo-icon">👨‍🍳</div>
                <div>
                  <h1 className="app-title">Recipe Finder</h1>
                  <p className="app-subtitle">Discover delicious recipes from around the world</p>
                </div>
              </div>
              <div className="header-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                </svg>
                Free API - No Key Required
              </div>
            </div>
          </div>
        </header>

        <main className="main-content">
          <div className="container">
            <div className="search-section">
              <SearchBar />
            </div>
            <RecipeGrid />
          </div>
        </main>

        <RecipeDetail />

        <footer className="app-footer">
          <div className="container">
            <p className="footer-text">
              Powered by{' '}
              <a
                href="https://www.themealdb.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                TheMealDB
              </a>
              {' '}• A free recipe API
            </p>
          </div>
        </footer>
      </div>
    </Provider>
  );
}

export default App;

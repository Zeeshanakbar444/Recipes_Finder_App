import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecipes, addToSearchHistory } from '../store/recipeSlice';
import './SearchBar.css';

const SearchBar = () => {
    const [query, setQuery] = useState('');
    const dispatch = useDispatch();
    const { loading, searchHistory } = useSelector((state) => state.recipes);

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            dispatch(fetchRecipes(query));
            dispatch(addToSearchHistory(query));
            setQuery('');
        }
    };

    const handleHistoryClick = (historyItem) => {
        setQuery(historyItem);
        dispatch(fetchRecipes(historyItem));
    };

    return (
        <div className="search-bar-container">
            <form onSubmit={handleSearch} className="search-form">
                <div className="search-input-wrapper">
                    <svg className="search-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                    </svg>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search for recipes or ingredients..."
                        className="search-input"
                        disabled={loading}
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => setQuery('')}
                            className="clear-btn"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    )}
                </div>
                <button type="submit" className="btn btn-primary search-btn" disabled={loading || !query.trim()}>
                    {loading ? (
                        <>
                            <svg className="loading-spinner" width="20" height="20" viewBox="0 0 24 24">
                                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" opacity="0.25" />
                                <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="4" fill="none" />
                            </svg>
                            Searching...
                        </>
                    ) : (
                        <>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.35-4.35" />
                            </svg>
                            Search
                        </>
                    )}
                </button>
            </form>

            {searchHistory.length > 0 && (
                <div className="search-history">
                    <div className="history-header">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                        </svg>
                        Recent Searches
                    </div>
                    <div className="history-items">
                        {searchHistory.map((item, index) => (
                            <button
                                key={index}
                                onClick={() => handleHistoryClick(item)}
                                className="history-item"
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchBar;

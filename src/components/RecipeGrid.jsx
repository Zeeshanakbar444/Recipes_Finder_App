import { useSelector } from 'react-redux';
import RecipeCard from './RecipeCard';
import './RecipeGrid.css';

const RecipeGrid = () => {
    const { items, loading, error } = useSelector((state) => state.recipes);

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner-large"></div>
                <p className="loading-text">Finding delicious recipes...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container">
                <div className="error-icon">⚠️</div>
                <h3 className="error-title">Oops! Something went wrong</h3>
                <p className="error-message">{error}</p>
                <p className="error-hint">
                    Make sure you have set your OpenAI API key in the .env file:
                    <code>VITE_OPENAI_API_KEY=your_api_key_here</code>
                </p>
            </div>
        );
    }

    if (!items || items.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <h3 className="empty-title">Ready to Cook?</h3>
                <p className="empty-message">
                    Search for ingredients or dish names to discover amazing recipes!
                </p>
                <div className="suggestion-chips">
                    <span className="suggestion-chip">Try: "pasta"</span>
                    <span className="suggestion-chip">Try: "chicken"</span>
                    <span className="suggestion-chip">Try: "vegetarian"</span>
                </div>
            </div>
        );
    }

    return (
        <div className="recipe-grid">
            {items.map((recipe, index) => (
                <RecipeCard key={index} recipe={recipe} />
            ))}
        </div>
    );
};

export default RecipeGrid;

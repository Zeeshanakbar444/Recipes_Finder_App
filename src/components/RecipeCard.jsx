import { useDispatch } from 'react-redux';
import { selectRecipe } from '../store/recipeSlice';
import './RecipeCard.css';

const RecipeCard = ({ recipe }) => {
    const dispatch = useDispatch();

    const getDifficultyColor = (difficulty) => {
        const colors = {
            easy: '#10b981',
            medium: '#f59e0b',
            hard: '#ef4444',
        };
        return colors[difficulty?.toLowerCase()] || '#94a3b8';
    };

    return (
        <div className="recipe-card" onClick={() => dispatch(selectRecipe(recipe))}>
            <div className="recipe-card-header">
                <div className="recipe-emoji">🍳</div>
                <div className="recipe-difficulty" style={{ background: getDifficultyColor(recipe.difficulty) }}>
                    {recipe.difficulty || 'Medium'}
                </div>
            </div>

            <h3 className="recipe-title">{recipe.name}</h3>
            <p className="recipe-description">{recipe.description}</p>

            <div className="recipe-meta">
                <div className="meta-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span>{recipe.prepTime || '30 min'}</span>
                </div>
                <div className="meta-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    <span>{recipe.servings || '4'} servings</span>
                </div>
            </div>

            {recipe.tags && recipe.tags.length > 0 && (
                <div className="recipe-tags">
                    {recipe.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="tag">{tag}</span>
                    ))}
                </div>
            )}

            <div className="recipe-cuisine">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
                {recipe.cuisine || 'International'}
            </div>
        </div>
    );
};

export default RecipeCard;

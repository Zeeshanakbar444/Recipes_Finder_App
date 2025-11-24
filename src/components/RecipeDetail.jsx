import { useDispatch, useSelector } from 'react-redux';
import { selectRecipe } from '../store/recipeSlice';
import './RecipeDetail.css';

const RecipeDetail = () => {
    const dispatch = useDispatch();
    const { selectedRecipe } = useSelector((state) => state.recipes);

    if (!selectedRecipe) return null;

    const handleClose = (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            dispatch(selectRecipe(null));
        }
    };

    return (
        <div className="modal-overlay" onClick={handleClose}>
            <div className="modal-content">
                <button className="close-btn" onClick={() => dispatch(selectRecipe(null))}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                {selectedRecipe.image && (
                    <div className="recipe-image-container">
                        <img src={selectedRecipe.image} alt={selectedRecipe.name} className="recipe-image" />
                        <div className="image-overlay"></div>
                    </div>
                )}

                <div className="modal-header">
                    <h2 className="modal-title">{selectedRecipe.name}</h2>
                    <p className="modal-description">{selectedRecipe.description}</p>

                    <div className="recipe-info-grid">
                        <div className="info-item">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12 6 12 12 16 14" />
                            </svg>
                            <div>
                                <div className="info-label">Prep Time</div>
                                <div className="info-value">{selectedRecipe.prepTime}</div>
                            </div>
                        </div>
                        <div className="info-item">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12 6 12 12 16 14" />
                            </svg>
                            <div>
                                <div className="info-label">Cook Time</div>
                                <div className="info-value">{selectedRecipe.cookTime}</div>
                            </div>
                        </div>
                        <div className="info-item">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                            <div>
                                <div className="info-label">Servings</div>
                                <div className="info-value">{selectedRecipe.servings}</div>
                            </div>
                        </div>
                        <div className="info-item">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                            </svg>
                            <div>
                                <div className="info-label">Difficulty</div>
                                <div className="info-value">{selectedRecipe.difficulty}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="modal-body">
                    <section className="ingredients-section">
                        <h3 className="section-title">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="7" height="7" />
                                <rect x="14" y="3" width="7" height="7" />
                                <rect x="14" y="14" width="7" height="7" />
                                <rect x="3" y="14" width="7" height="7" />
                            </svg>
                            Ingredients
                        </h3>
                        <ul className="ingredients-list">
                            {selectedRecipe.ingredients && selectedRecipe.ingredients.map((ingredient, index) => (
                                <li key={index} className="ingredient-item">
                                    <span className="ingredient-bullet">•</span>
                                    {ingredient}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="instructions-section">
                        <h3 className="section-title">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="8" y1="6" x2="21" y2="6" />
                                <line x1="8" y1="12" x2="21" y2="12" />
                                <line x1="8" y1="18" x2="21" y2="18" />
                                <line x1="3" y1="6" x2="3.01" y2="6" />
                                <line x1="3" y1="12" x2="3.01" y2="12" />
                                <line x1="3" y1="18" x2="3.01" y2="18" />
                            </svg>
                            Instructions
                        </h3>
                        <ol className="instructions-list">
                            {selectedRecipe.instructions && selectedRecipe.instructions.map((step, index) => (
                                <li key={index} className="instruction-step">
                                    <span className="step-number">{index + 1}</span>
                                    <span className="step-text">{step}</span>
                                </li>
                            ))}
                        </ol>
                    </section>

                    {selectedRecipe.tags && selectedRecipe.tags.length > 0 && (
                        <div className="recipe-tags-detail">
                            {selectedRecipe.tags.map((tag, index) => (
                                <span key={index} className="tag-detail">{tag}</span>
                            ))}
                        </div>
                    )}

                    {selectedRecipe.video && (
                        <div className="video-section">
                            <a
                                href={selectedRecipe.video}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="video-link btn btn-primary"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <polygon points="5 3 19 12 5 21 5 3" />
                                </svg>
                                Watch Video Tutorial
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RecipeDetail;

// Using TheMealDB - A free recipe API (no API key required!)
// API Documentation: https://www.themealdb.com/api.php

const MEAL_DB_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Helper function to transform MealDB data to our format
const transformMealDBRecipe = (meal) => {
    // Extract ingredients and measurements
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if (ingredient && ingredient.trim()) {
            ingredients.push(`${measure ? measure.trim() + ' ' : ''}${ingredient.trim()}`);
        }
    }

    // Split instructions into steps
    const instructions = meal.strInstructions
        ? meal.strInstructions.split(/\r?\n/).filter(step => step.trim().length > 0)
        : [];

    // Generate tags from category and area
    const tags = [];
    if (meal.strCategory) tags.push(meal.strCategory);
    if (meal.strArea) tags.push(meal.strArea);
    if (meal.strTags) {
        tags.push(...meal.strTags.split(',').map(tag => tag.trim()));
    }

    return {
        name: meal.strMeal,
        description: `Delicious ${meal.strArea || ''} ${meal.strCategory || 'dish'} perfect for any occasion.`,
        ingredients,
        instructions,
        prepTime: '20 min',
        cookTime: '30 min',
        servings: '4',
        difficulty: 'Medium',
        cuisine: meal.strArea || 'International',
        tags: tags.filter(Boolean),
        image: meal.strMealThumb,
        video: meal.strYoutube,
        source: meal.strSource,
    };
};

export const searchRecipes = async (searchQuery) => {
    try {
        // Try searching by name first
        const searchResponse = await fetch(
            `${MEAL_DB_BASE_URL}/search.php?s=${encodeURIComponent(searchQuery)}`
        );

        if (!searchResponse.ok) {
            throw new Error('Failed to fetch recipes from MealDB');
        }

        const searchData = await searchResponse.json();

        // If we found meals, return them
        if (searchData.meals && searchData.meals.length > 0) {
            return searchData.meals.slice(0, 6).map(transformMealDBRecipe);
        }

        // If no results, try searching by main ingredient
        const ingredientResponse = await fetch(
            `${MEAL_DB_BASE_URL}/filter.php?i=${encodeURIComponent(searchQuery)}`
        );

        const ingredientData = await ingredientResponse.json();

        if (ingredientData.meals && ingredientData.meals.length > 0) {
            // Get detailed info for each meal
            const detailedMeals = await Promise.all(
                ingredientData.meals.slice(0, 6).map(async (meal) => {
                    const detailResponse = await fetch(
                        `${MEAL_DB_BASE_URL}/lookup.php?i=${meal.idMeal}`
                    );
                    const detailData = await detailResponse.json();
                    return detailData.meals ? detailData.meals[0] : null;
                })
            );

            return detailedMeals
                .filter(Boolean)
                .map(transformMealDBRecipe);
        }

        // If still no results, get random meals as suggestions
        const randomMeals = await Promise.all(
            Array(4).fill(null).map(async () => {
                const randomResponse = await fetch(`${MEAL_DB_BASE_URL}/random.php`);
                const randomData = await randomResponse.json();
                return randomData.meals ? randomData.meals[0] : null;
            })
        );

        if (randomMeals.some(Boolean)) {
            return randomMeals
                .filter(Boolean)
                .map(transformMealDBRecipe);
        }

        throw new Error('No recipes found. Try searching for something else!');
    } catch (error) {
        console.error('Recipe API Error:', error);
        throw new Error(error.message || 'Failed to fetch recipes. Please try again.');
    }
};

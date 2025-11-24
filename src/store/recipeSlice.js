import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { searchRecipes } from '../services/openaiService';

export const fetchRecipes = createAsyncThunk(
    'recipes/fetchRecipes',
    async (searchQuery, { rejectWithValue }) => {
        try {
            const recipes = await searchRecipes(searchQuery);
            return recipes;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const recipeSlice = createSlice({
    name: 'recipes',
    initialState: {
        items: [],
        loading: false,
        error: null,
        selectedRecipe: null,
        searchHistory: [],
    },
    reducers: {
        selectRecipe: (state, action) => {
            state.selectedRecipe = action.payload;
        },
        clearRecipes: (state) => {
            state.items = [];
            state.error = null;
        },
        addToSearchHistory: (state, action) => {
            if (!state.searchHistory.includes(action.payload)) {
                state.searchHistory.unshift(action.payload);
                if (state.searchHistory.length > 5) {
                    state.searchHistory.pop();
                }
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchRecipes.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchRecipes.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchRecipes.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { selectRecipe, clearRecipes, addToSearchHistory } = recipeSlice.actions;
export default recipeSlice.reducer;

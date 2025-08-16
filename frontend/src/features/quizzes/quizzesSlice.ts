import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

interface Quiz {
  _id: string;
  title: string;
  description: string;
  date: string;
}

interface QuizState {
  quizzes: Quiz[];
  loading: boolean;
  error: string | null;
}

const initialState: QuizState = {
  quizzes: [],
  loading: false,
  error: null,
};

// Fetch all quizzes
export const fetchQuizzes = createAsyncThunk('quizzes/fetchAll', async () => {
  const token = localStorage.getItem('token');
  const response = await axios.get('http://localhost:5000/api/quizzes', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data as Quiz[];
});

const quizSlice = createSlice({
  name: 'quizzes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchQuizzes.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchQuizzes.fulfilled, (state, action: PayloadAction<Quiz[]>) => {
      state.loading = false;
      state.quizzes = action.payload;
    });
    builder.addCase(fetchQuizzes.rejected, (state) => {
      state.loading = false;
      state.error = 'Failed to fetch quizzes';
    });
  },
});

export default quizSlice.reducer;

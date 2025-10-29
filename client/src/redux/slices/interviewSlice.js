import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = '/api/interview';

export const fetchQuestions = createAsyncThunk('interview/fetchQuestions', async (params, { rejectWithValue }) => {
  try {
    const response = await axios.get(`${API_URL}/questions`, { params });
    return response.data.questions;
  } catch (error) {
    const message = error.response?.data?.message || error.message || 'Failed to fetch questions';
    return rejectWithValue(message);
  }
});

export const evaluateAnswer = createAsyncThunk('interview/evaluateAnswer', async (data, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.post(`${API_URL}/evaluate`, data, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data.evaluation;
  } catch (error) {
    const message = error.response?.data?.message || error.message || 'Failed to evaluate answer';
    return rejectWithValue(message);
  }
});

const interviewSlice = createSlice({
  name: 'interview',
  initialState: {
    questions: [],
    currentQuestion: null,
    evaluation: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    setCurrentQuestion: (state, action) => {
      state.currentQuestion = action.payload;
    },
    clearEvaluation: (state) => {
      state.evaluation = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuestions.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchQuestions.fulfilled, (state, action) => {
        state.questions = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(fetchQuestions.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(evaluateAnswer.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(evaluateAnswer.fulfilled, (state, action) => {
        state.evaluation = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(evaluateAnswer.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setCurrentQuestion, clearEvaluation } = interviewSlice.actions;
export default interviewSlice.reducer;
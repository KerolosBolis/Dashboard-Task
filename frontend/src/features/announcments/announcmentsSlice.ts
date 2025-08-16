import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

interface Announcement {
  _id: string;
  title: string;
  message: string;
  date: string;
}

interface AnnouncementState {
  announcements: Announcement[];
  loading: boolean;
  error: string | null;
}

const initialState: AnnouncementState = {
  announcements: [],
  loading: false,
  error: null,
};

// Fetch all announcements
export const fetchAnnouncements = createAsyncThunk('announcements/fetchAll', async () => {
  const token = localStorage.getItem('token');
  const response = await axios.get('http://localhost:5000/api/announcements', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data as Announcement[];
});

const announcementSlice = createSlice({
  name: 'announcements',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchAnnouncements.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchAnnouncements.fulfilled, (state, action: PayloadAction<Announcement[]>) => {
      state.loading = false;
      state.announcements = action.payload;
    });
    builder.addCase(fetchAnnouncements.rejected, (state) => {
      state.loading = false;
      state.error = 'Failed to fetch announcements';
    });
  },
});

export default announcementSlice.reducer;

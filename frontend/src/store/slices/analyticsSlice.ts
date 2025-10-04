import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AnalyticsState {
  pageViews: Record<string, number>;
  sessionStart: number;
  currentPage: string;
}

const initialState: AnalyticsState = {
  pageViews: {},
  sessionStart: Date.now(),
  currentPage: '/',
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    trackPageView: (state, action: PayloadAction<string>) => {
      const page = action.payload;
      state.currentPage = page;
      state.pageViews[page] = (state.pageViews[page] || 0) + 1;
    },
    resetSession: (state) => {
      state.sessionStart = Date.now();
      state.pageViews = {};
    },
  },
});

export const { trackPageView, resetSession } = analyticsSlice.actions;
export default analyticsSlice.reducer;

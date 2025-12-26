import { configureStore, createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { authApi, studiesApi, analyticsApi, trendsApi } from '@/api';
import type { User, Study, StudyFilters, PaginationMeta, TrendItem, TrendStats, AnalyticsOverview, StudyAnalytics } from '@/types';

// ============ Auth Slice ============
interface AuthState { user: User | null; isAuthenticated: boolean; isLoading: boolean; error: string | null; }
const authInitialState: AuthState = { user: null, isAuthenticated: false, isLoading: false, error: null };

export const login = createAsyncThunk('auth/login', async ({ email, password }: { email: string; password: string }, { rejectWithValue }) => {
  try {
    const result = await authApi.login(email, password);
    localStorage.setItem('air_access_token', result.tokens.accessToken);
    localStorage.setItem('air_refresh_token', result.tokens.refreshToken);
    return result.user;
  } catch (error: any) { return rejectWithValue(error.response?.data?.message || 'Login failed'); }
});

export const fetchProfile = createAsyncThunk('auth/fetchProfile', async (_, { rejectWithValue }) => {
  try { return await authApi.getProfile(); } catch (error: any) { return rejectWithValue(error.response?.data?.message || 'Failed to fetch profile'); }
});

export const logout = createAsyncThunk('auth/logout', async () => {
  await authApi.logout().catch(() => {});
  localStorage.removeItem('air_access_token');
  localStorage.removeItem('air_refresh_token');
});

const authSlice = createSlice({
  name: 'auth', initialState: authInitialState,
  reducers: { clearError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(login.fulfilled, (state, action) => { state.isLoading = false; state.isAuthenticated = true; state.user = action.payload; })
      .addCase(login.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })
      .addCase(fetchProfile.pending, (state) => { state.isLoading = true; })
      .addCase(fetchProfile.fulfilled, (state, action) => { state.isLoading = false; state.isAuthenticated = true; state.user = action.payload; })
      .addCase(fetchProfile.rejected, (state) => { state.isLoading = false; state.isAuthenticated = false; })
      .addCase(logout.fulfilled, (state) => { state.user = null; state.isAuthenticated = false; });
  },
});

// ============ Studies Slice ============
interface StudiesState { items: Study[]; featured: Study[]; recent: Study[]; currentStudy: Study | null; relatedStudies: Study[]; tags: string[]; meta: PaginationMeta | null; filters: StudyFilters; isLoading: boolean; error: string | null; }
const studiesInitialState: StudiesState = { items: [], featured: [], recent: [], currentStudy: null, relatedStudies: [], tags: [], meta: null, filters: { page: 1, limit: 10 }, isLoading: false, error: null };

export const fetchStudies = createAsyncThunk('studies/fetchStudies', async (filters: StudyFilters) => studiesApi.getAll(filters));
export const fetchStudyById = createAsyncThunk('studies/fetchStudyById', async (id: string) => studiesApi.getById(id));
export const fetchFeaturedStudies = createAsyncThunk('studies/fetchFeatured', async () => studiesApi.getFeatured());
export const fetchRecentStudies = createAsyncThunk('studies/fetchRecent', async (limit: number = 10) => studiesApi.getRecent(limit));
export const fetchTags = createAsyncThunk('studies/fetchTags', async () => studiesApi.getTags());

const studiesSlice = createSlice({
  name: 'studies', initialState: studiesInitialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<StudyFilters>>) => { state.filters = { ...state.filters, ...action.payload }; },
    resetFilters: (state) => { state.filters = { page: 1, limit: 10 }; },
    clearCurrentStudy: (state) => { state.currentStudy = null; state.relatedStudies = []; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudies.pending, (state) => { state.isLoading = true; })
      .addCase(fetchStudies.fulfilled, (state, action) => { state.isLoading = false; state.items = action.payload.data; state.meta = action.payload.meta; })
      .addCase(fetchStudies.rejected, (state, action) => { state.isLoading = false; state.error = action.error.message || 'Failed'; })
      .addCase(fetchStudyById.pending, (state) => { state.isLoading = true; })
      .addCase(fetchStudyById.fulfilled, (state, action) => { state.isLoading = false; state.currentStudy = action.payload.study; state.relatedStudies = action.payload.related; })
      .addCase(fetchFeaturedStudies.fulfilled, (state, action) => { state.featured = action.payload; })
      .addCase(fetchRecentStudies.fulfilled, (state, action) => { state.recent = action.payload; })
      .addCase(fetchTags.fulfilled, (state, action) => { state.tags = action.payload; });
  },
});

// ============ Analytics Slice ============
interface AnalyticsState { overview: AnalyticsOverview | null; studyAnalytics: StudyAnalytics | null; isLoading: boolean; }
const analyticsInitialState: AnalyticsState = { overview: null, studyAnalytics: null, isLoading: false };

export const fetchAnalyticsOverview = createAsyncThunk('analytics/fetchOverview', async () => analyticsApi.getOverview());
export const fetchStudyAnalytics = createAsyncThunk('analytics/fetchStudyAnalytics', async () => analyticsApi.getStudyAnalytics());

const analyticsSlice = createSlice({
  name: 'analytics', initialState: analyticsInitialState, reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalyticsOverview.pending, (state) => { state.isLoading = true; })
      .addCase(fetchAnalyticsOverview.fulfilled, (state, action) => { state.isLoading = false; state.overview = action.payload; })
      .addCase(fetchStudyAnalytics.fulfilled, (state, action) => { state.studyAnalytics = action.payload; });
  },
});

// ============ Trends Slice ============
interface TrendsState { items: TrendItem[]; selectedTrend: TrendItem | null; stats: TrendStats | null; isLoading: boolean; }
const trendsInitialState: TrendsState = { items: [], selectedTrend: null, stats: null, isLoading: false };

export const fetchTrends = createAsyncThunk('trends/fetchTrends', async (filters?: { ring?: string; quadrant?: string }) => trendsApi.getAll(filters));
export const fetchTrendStats = createAsyncThunk('trends/fetchStats', async () => trendsApi.getStats());

const trendsSlice = createSlice({
  name: 'trends', initialState: trendsInitialState,
  reducers: { setSelectedTrend: (state, action: PayloadAction<TrendItem | null>) => { state.selectedTrend = action.payload; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTrends.pending, (state) => { state.isLoading = true; })
      .addCase(fetchTrends.fulfilled, (state, action) => { state.isLoading = false; state.items = action.payload; })
      .addCase(fetchTrendStats.fulfilled, (state, action) => { state.stats = action.payload; });
  },
});

// ============ Store ============
export const store = configureStore({
  reducer: { auth: authSlice.reducer, studies: studiesSlice.reducer, analytics: analyticsSlice.reducer, trends: trendsSlice.reducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const authActions = authSlice.actions;
export const studiesActions = studiesSlice.actions;
export const trendsActions = trendsSlice.actions;

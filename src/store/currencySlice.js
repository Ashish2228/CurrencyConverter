import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getCurrencyPairApi, getExchangeRateApi } from '../services/api';
import { getErrorMessage } from '../constants/errorMessages';

export const getCurrencyListData = createAsyncThunk(
    'currency/data',
    async (_, { rejectWithValue }) => {
        try {
            const res = await getCurrencyPairApi();
            return res.data;
        } catch (error) {
            return rejectWithValue({ message: getErrorMessage(error) });
        }
    },
);

export const getLiveExchangeRateData = createAsyncThunk(
    'currency/live-exchange-rate',
    async ({ sourceCurrency, destinationCurrency }, { rejectWithValue }) => {
        try {
            const res = await getExchangeRateApi(
                sourceCurrency,
                destinationCurrency,
            );
            return res.data;
        } catch (error) {
            return rejectWithValue(error);
        }
    },
);

const MAX_HISTORY_ITEMS = 10;

const initialState = {
    loading: false,
    rateLoading: false,
    currencyList: [],
    exchangeRate: {},
    history: [],
    error: null,
};

const currencySlice = createSlice({
    name: 'currencySlice',
    initialState,
    reducers: {
        addToHistory: (state, { payload }) => {
            const next = [payload, ...(state?.history ?? [])];
            state.history = next.slice(0, MAX_HISTORY_ITEMS);
        },
    },
    extraReducers: builder => {
        builder
            .addCase(getCurrencyListData.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getCurrencyListData.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.currencyList = payload;
                state.error = null;
            })
            .addCase(getCurrencyListData.rejected, (state, { payload }) => {
                state.loading = false;
                state.error = payload?.message ?? 'Failed to load currencies.';
            })
            .addCase(getLiveExchangeRateData.pending, state => {
                state.rateLoading = true;
            })
            .addCase(
                getLiveExchangeRateData.fulfilled,
                (state, { payload }) => {
                    state.rateLoading = false;
                    state.exchangeRate = payload;
                    state.error = null;
                },
            )
            .addCase(getLiveExchangeRateData.rejected, (state, { payload }) => {
                state.rateLoading = false;
                state.error = payload ?? 'Failed to load exchange rate.';
            });
    },
});

export const { addToHistory } = currencySlice.actions;
export const selectHistorySelector = state =>
    state?.currencySlice?.history ?? [];

export const exchangeRateSelector = state =>
    state?.currencySlice?.exchangeRate ?? {};

export default currencySlice.reducer;

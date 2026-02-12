import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    combineReducers,
    configureStore,
    createAction,
} from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import autoMergeLevel1 from 'redux-persist/es/stateReconciler/autoMergeLevel1';
import currencySlice from './currencySlice';

export const resetStore = createAction('RESET_STORE');

const appReducer = combineReducers({
    currencySlice,
});

const rootReducer = (state, action) => {
    return appReducer(state, action);
};

const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    stateReconciler: autoMergeLevel1,
    blacklist: [],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware({
            immutableCheck: { warnAfter: 128 },
            serializableCheck: false,
        }),
});

export const persistor = persistStore(store, null, _data => {});

export default store;

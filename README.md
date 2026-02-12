# Currency Converter

A React Native app for currency conversion with history tracking and trend visualization.

## Approach & Assumptions

-   **Currency pairs**: Source list comes from Instarem API; destination list depends on the selected source.
-   **Exchange rates**: Use exchangerates_data API (base + symbols). Rates are derived directly when base matches source, or inverted when base matches destination.
-   **History**: Stored in Redux, persisted to AsyncStorage. Max 10 items.
-   **Offline**: NetInfo checks connection. Offline banner shows when disconnected; cached data is used when available.

## API Rate Limit Warning

The exchange rate API (exchangerates_data) runs on a **free plan with limited calls**. Hitting the limit can block requests

## Folder Structure

Two-level structure:

**App-level (global)** – shared across the app:

-   `components/` – CustomLoader, CustomModal, GenricHeader, OfflineBanner, TrendChart
-   `constants/` – currency flags, error messages
-   `helpers/` – amount parsing, list building, swap logic
-   `hooks/` – useCurrencyConversion, useNetworkStatus
-   `routes/` – Stack navigator
-   `services/` – API calls
-   `store/` – Redux slice + persist config
-   `styles/` – colors
-   `assets/` – fonts, images

**Feature-level (screens)** – grouped by screen:

-   `screeens/CurrencyConversionScreen/` – main conversion screen + its components (ConversionCard, ConvertedAmount, modals, etc.)
-   `screeens/HistoryScreen/` – history list

Single Redux store for the data layer. `currencySlice` handles currency list, exchange rate, and history. Persisted via redux-persist.

## How to Test

1. **Install & run**

    ```bash
    npm install
    npm start
    ```

    In another terminal:

    ```bash
    npm run ios
    # or
    npm run android
    ```

2. **Happy path**

    - Pick From/To currencies, enter amount, see converted result, tap "Proceed With Exchange" to save to history
    - Scroll to "Recent Conversions" on home, tap "History" to open history screen
    - History screen shows a trend chart; tap chart to see values

3. **Edge cases**
    - Offline: turn off WiFi, check Offline banner and cached behaviour
    - Invalid input: only digits and decimal allowed
    - Same currency: From = To does not trigger rate fetch

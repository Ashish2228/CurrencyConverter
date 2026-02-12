import axios from 'axios';

const BASE_URL = 'https://www.instarem.com/api/v1/public';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const withRetry = async (requestFn, maxRetries = 3) => {
    let lastError;
    for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
        try {
            return await requestFn();
        } catch (error) {
            lastError = error;
            const isRetryable =
                !error.response ||
                (error.response?.status >= 500 && error.response?.status < 600);
            if (attempt < maxRetries && isRetryable) {
                await sleep(1000 * (attempt + 1));
            } else {
                throw lastError;
            }
        }
    }
    throw lastError;
};

export const getCurrencyPairApi = async () => {
    return withRetry(() =>
        axios({
            url: `${BASE_URL}/currency/pair?source_currency=[USD,EUR,GBP,INR,JPY,AUD,CAD,CHF,SGD]`,
            method: 'get',
        }),
    );
};

export const getExchangeRateApi = async (
    sourceCurrency,
    destinationCurrency,
) => {
    return withRetry(() =>
        axios({
            url: `https://api.apilayer.com/exchangerates_data/latest?base=${sourceCurrency}&symbols=${destinationCurrency}`,
            method: 'get',
            headers: {
                apikey: 's9qlgqnrNSw4DU18OH0YzaCZbqLTe2Wp',
            },
        }),
    );
};

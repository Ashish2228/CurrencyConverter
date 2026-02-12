import { BASE_COUNTRY_FLAG } from '../constants/currencyFlags';

export { BASE_COUNTRY_FLAG };

export const parseAmountToNumeric = amount => {
    const parsed = parseFloat(String(amount || '').replace(',', '.'));
    return Number.isNaN(parsed) ? 0 : parsed;
};

export const calculateConvertedAmount = (amount, rate) => {
    if (!amount || rate == null) return 0;
    return amount * rate;
};

export const formatAmountForDisplay = value => {
    if (!value && value !== 0) return '';
    const rounded = value % 1 === 0 ? value.toFixed(0) : value.toFixed(2);
    return String(rounded);
};

export const buildSourceList = data => {
    return Object.keys(data || {}).map(code => {
        const first = data[code][0];
        return {
            code,
            name: first?.source_currency_name || code,
            flag: BASE_COUNTRY_FLAG[code] || '🏳️',
        };
    });
};

export const buildDestinationList = (countryList, sourceCode, rateMap = {}) => {
    const items = countryList[sourceCode] || [];
    return items?.map(item => {
        const destCode = item?.destination_currency_code;
        const rateKey = `${sourceCode}_${destCode}`;
        return {
            code: destCode,
            name: item.destination_currency_name,
            flag: BASE_COUNTRY_FLAG[destCode] || '🏳️',
            rate: rateMap[rateKey] ?? null,
        };
    });
};

export const findSwapPair = (
    countryList,
    sources,
    newSourceCode,
    newDestCode,
) => {
    const sourceMatch = sources.find(s => s.code === newSourceCode);
    if (!sourceMatch) return null;

    const destItems = countryList[newSourceCode] || [];
    const destMatch = destItems.find(
        item => item?.destination_currency_code === newDestCode,
    );

    if (!destMatch) return null;

    const destination = {
        code: destMatch.destination_currency_code,
        name: destMatch.destination_currency_name,
        flag: BASE_COUNTRY_FLAG[destMatch.destination_currency_code] || '🏳️',
        rate: null,
    };

    return { source: sourceMatch, destination };
};

export const getFirstDestinationForSource = (countryList, sourceCode) => {
    const items = countryList[sourceCode] || [];
    const first = items[0];
    if (!first) return null;
    return {
        code: first.destination_currency_code,
        name: first.destination_currency_name,
        flag: BASE_COUNTRY_FLAG[first.destination_currency_code] || '🏳️',
        rate: null,
    };
};

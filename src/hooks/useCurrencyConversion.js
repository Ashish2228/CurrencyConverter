import { useEffect, useMemo, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    addToHistory,
    getCurrencyListData,
    getLiveExchangeRateData,
} from '../store/currencySlice';
import { exchangeRateSelector } from '../store/currencySlice';
import {
    parseAmountToNumeric,
    calculateConvertedAmount,
    formatAmountForDisplay,
    buildSourceList,
    buildDestinationList,
    findSwapPair,
    getFirstDestinationForSource,
} from '../helpers/currencyHelpers';

function ensureSelectedInDestinations(list, selected) {
    if (!selected || list.some(x => x.code === selected.code)) return list;
    return [
        ...list,
        {
            code: selected.code,
            name: selected.name,
            flag: selected.flag,
            rate: selected.rate ?? null,
        },
    ];
}

function filterDestinationsByQuery(destinations, query) {
    const q = (query || '').trim().toLowerCase();

    if (!q) {
        return destinations;
    }
    return destinations.filter(
        x =>
            x.code?.toLowerCase?.().includes(q) ||
            x.name?.toLowerCase?.().includes(q),
    );
}

function isValidForHistory(source, dest, amount, rate) {
    return !!source && !!dest && amount > 0 && rate != null;
}

const createHistoryEntry = (source, dest, amount, result, rate) => ({
    id: Date.now().toString(),
    timestamp: new Date().toISOString(),
    sourceCode: source.code,
    sourceFlag: source.flag,
    destinationCode: dest.code,
    destinationFlag: dest.flag,
    amount,
    result,
    rate,
});

function computeInverseSwap(source, dest, rate) {
    const inverseRate = rate != null && rate !== 0 ? 1 / rate : null;
    return {
        newSource: { code: dest.code, name: dest.name, flag: dest.flag },
        newDest: {
            code: source.code,
            name: source.name,
            flag: source.flag,
            rate: inverseRate,
        },
        inverseRate,
    };
}

export function useCurrencyConversion() {
    const dispatch = useDispatch();
    const exchangeRate = useSelector(exchangeRateSelector);

    const [countryList, setCountryList] = useState({});
    const [sources, setSources] = useState([]);
    const [selectedSource, setSelectedSource] = useState(null);
    const [selectedDestination, setSelectedDestination] = useState(null);
    const [amount, setAmount] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [isSourceModalVisible, setIsSourceModalVisible] = useState(false);
    const [isDestinationModalVisible, setIsDestinationModalVisible] =
        useState(false);
    const [loading, setloading] = useState(true);

    const { base, rates } = exchangeRate || {};

    const currentRate = useMemo(() => {
        const src = selectedSource?.code;
        const dest = selectedDestination?.code;
        if (!src || !dest || src === dest) {
            return null;
        }
        if (base === src && typeof rates?.[dest] === 'number') {
            return rates[dest];
        }
        if (base === dest && typeof rates?.[src] === 'number') {
            return 1 / rates[src];
        }
        return null;
    }, [base, rates, selectedSource?.code, selectedDestination?.code]);

    const isLoadingRate = useSelector(
        state => state?.currencySlice?.rateLoading ?? false,
    );

    const rateUnavailable = currentRate == null;

    useEffect(() => {
        loadCurrencies();
    }, [loadCurrencies]);

    useEffect(() => {
        if (!selectedSource?.code || selectedDestination) return;
        const first = getFirstDestinationForSource(
            countryList,
            selectedSource?.code,
        );
        if (first) setSelectedDestination(first);
    }, [countryList, selectedSource?.code, selectedDestination]);

    useEffect(() => {
        if (
            !selectedSource?.code ||
            !selectedDestination?.code ||
            selectedSource?.code === selectedDestination?.code
        ) {
            return;
        }
        const hasDirectRate =
            base === selectedSource?.code &&
            typeof rates?.[selectedDestination?.code] === 'number';

        const hasInverseRate =
            base === selectedDestination?.code &&
            typeof rates?.[selectedSource?.code] === 'number';

        if (hasDirectRate || hasInverseRate) {
            return;
        }
        dispatch(
            getLiveExchangeRateData({
                sourceCurrency: selectedSource?.code,
                destinationCurrency: selectedDestination?.code,
            }),
        );
    }, [
        dispatch,
        selectedSource?.code,
        selectedDestination?.code,
        base,
        rates,
    ]);

    const loadCurrencies = useCallback(async () => {
        const { payload } = await dispatch(getCurrencyListData());
        setloading(false);
        if (payload) {
            setCountryList(payload?.data);
            const list = buildSourceList(payload?.data);
            setSources(list);
            if (list?.length && !selectedSource) {
                setSelectedSource(list[0]);
            }
        }
    }, [dispatch, selectedSource]);

    const availableDestinations = useMemo(() => {
        if (!selectedSource?.code) return [];
        const list = buildDestinationList(countryList, selectedSource.code);
        return ensureSelectedInDestinations(list, selectedDestination);
    }, [countryList, selectedSource?.code, selectedDestination]);

    const filteredDestinations = useMemo(
        () => filterDestinationsByQuery(availableDestinations, searchQuery),
        [availableDestinations, searchQuery],
    );

    const numericAmount = parseAmountToNumeric(amount);

    const convertedAmount = calculateConvertedAmount(
        numericAmount,
        currentRate,
    );

    const canSaveToHistory = isValidForHistory(
        selectedSource,
        selectedDestination,
        numericAmount,
        currentRate,
    );

    const handleSwapCurrencies = useCallback(() => {
        if (!selectedSource || !selectedDestination) {
            return;
        }
        const oldConverted = convertedAmount;
        const pair = findSwapPair(
            countryList,
            sources,
            selectedDestination.code,
            selectedSource.code,
        );
        if (pair) {
            setSelectedSource(pair.source);
            setSelectedDestination(pair.destination);
        } else {
            const { newSource, newDest } = computeInverseSwap(
                selectedSource,
                selectedDestination,
                currentRate,
            );
            setSelectedSource(newSource);
            setSelectedDestination(newDest);
        }
        if (oldConverted > 0) setAmount(formatAmountForDisplay(oldConverted));
    }, [
        selectedSource,
        selectedDestination,
        countryList,
        sources,
        convertedAmount,
        currentRate,
    ]);

    const handleSelectSource = useCallback(
        source => {
            setSelectedSource(source);
            setSelectedDestination(
                getFirstDestinationForSource(countryList, source.code),
            );
            setSearchQuery('');
            setIsSourceModalVisible(false);
        },
        [countryList],
    );

    const handleSelectDestination = useCallback(dest => {
        setSelectedDestination(dest);
        setIsDestinationModalVisible(false);
    }, []);

    const handleAddToHistory = useCallback(() => {
        if (!canSaveToHistory) return;
        const entry = createHistoryEntry(
            selectedSource,
            selectedDestination,
            numericAmount,
            convertedAmount,
            currentRate,
        );
        dispatch(addToHistory(entry));
        setAmount('');
    }, [
        canSaveToHistory,
        selectedSource,
        selectedDestination,
        numericAmount,
        convertedAmount,
        currentRate,
        dispatch,
        setAmount,
    ]);

    return {
        countryList,
        sources,
        selectedSource,
        selectedDestination,
        amount,
        setAmount,
        searchQuery,
        setSearchQuery,
        isSourceModalVisible,
        setIsSourceModalVisible,
        isDestinationModalVisible,
        setIsDestinationModalVisible,
        filteredDestinations,
        numericAmount,
        convertedAmount,
        currentRate,
        canSaveToHistory,
        rateUnavailable,
        isLoadingRate,
        handleSwapCurrencies,
        handleSelectSource,
        handleSelectDestination,
        handleAddToHistory,
        loading,
    };
}

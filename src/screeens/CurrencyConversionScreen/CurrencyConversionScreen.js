import React, { useCallback } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import colors from '../../styles/colors';
import { useCurrencyConversion } from '../../hooks/useCurrencyConversion';
import CurrentConversionList from './Components/CurrentConversionList';
import CurrencySelectorComponent from './Components/CurrencySelectorComponent';
import SwapButton from './Components/SwapButton';
import GenricInput from './Components/GenricInput';
import ConvertedAmount from './Components/ConvertedAmount';
import DestinationModal from './Components/DestinationModal';
import SourceModal from './Components/SourceModal';
import CustomLoader from '../../components/CustomLoader';

const CurrencyConversionScreen = () => {
    const {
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
    } = useCurrencyConversion();

    const onPressSource = useCallback(
        () => setIsSourceModalVisible(true),
        [setIsSourceModalVisible],
    );
    const onPressDestination = useCallback(
        () => setIsDestinationModalVisible(true),
        [setIsDestinationModalVisible],
    );

    return (
        <View style={styles.container}>
            <CustomLoader
                visible={loading}
                message="Loading..."
                style={styles.loader}
            />
            <ScrollView
                style={styles.content}
                contentContainerStyle={styles.contentContainer}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.currencySelectorContainer}>
                    <CurrencySelectorComponent
                        {...selectedSource}
                        onPress={onPressSource}
                    />

                    <SwapButton handleSwapCurrencies={handleSwapCurrencies} />

                    <CurrencySelectorComponent
                        {...selectedDestination}
                        onPress={onPressDestination}
                    />
                    <GenricInput
                        selectedSource={selectedSource}
                        amount={amount}
                        setAmount={setAmount}
                    />
                </View>

                <ConvertedAmount
                    numericAmount={numericAmount}
                    selectedDestination={selectedDestination}
                    convertedAmount={convertedAmount}
                    selectedSource={selectedSource}
                    currentRate={currentRate}
                    rateUnavailable={rateUnavailable}
                    isLoadingRate={isLoadingRate}
                />

                <TouchableOpacity
                    style={[
                        styles.saveButton,
                        !canSaveToHistory && styles.saveButtonDisabled,
                    ]}
                    activeOpacity={0.8}
                    onPress={handleAddToHistory}
                    disabled={!canSaveToHistory}
                >
                    <Text style={styles.saveButtonText}>
                        Proceed With Exchange
                    </Text>
                </TouchableOpacity>

                <CurrentConversionList />
            </ScrollView>

            {isSourceModalVisible && (
                <SourceModal
                    onRequestClose={() => setIsSourceModalVisible(false)}
                    visible={isSourceModalVisible}
                    data={sources}
                    handleSelectSource={handleSelectSource}
                />
            )}

            {isDestinationModalVisible && (
                <DestinationModal
                    onRequestClose={() => setIsDestinationModalVisible(false)}
                    visible={isDestinationModalVisible}
                    data={filteredDestinations}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    handleSelectDestination={handleSelectDestination}
                />
            )}
        </View>
    );
};

export default CurrencyConversionScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.primary,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 16,
        paddingVertical: 16,
        paddingBottom: 32,
    },
    currencySelectorContainer: {
        borderWidth: 1,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 16,
        borderColor: colors.border.light,
        backgroundColor: colors.base.white,
    },
    saveButton: {
        marginTop: 16,
        backgroundColor: colors.primary.main,
        borderRadius: 15,
        paddingVertical: 12,
        alignItems: 'center',
        justifyContent: 'center',
        height: 50,
    },
    saveButtonDisabled: {
        backgroundColor: colors.gray[300],
    },
    saveButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.base.white,
    },
    loader: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1000,
    },
});

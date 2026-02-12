import { StyleSheet, ActivityIndicator, Text } from 'react-native';
import React from 'react';
import moment from 'moment';
import colors from '../../../styles/colors';
import Animated, { FadeInDown, Layout, Easing } from 'react-native-reanimated';

const formatRateTimestamp = () =>
    `Mid-market exchange rate at ${moment
        .utc()
        .format('MMMM D, YYYY, h:mm a')} (UTC)`;

const ConvertedAmount = ({
    numericAmount,
    selectedDestination,
    convertedAmount,
    selectedSource,
    currentRate,
    rateUnavailable,
    isLoadingRate,
}) => {
    const rate = currentRate ?? selectedDestination?.rate;
    const title =
        selectedSource?.name && selectedDestination?.name
            ? `${selectedSource.name} to ${selectedDestination.name} today`
            : null;

    return (
        <Animated.View
            style={styles.resultContainer}
            layout={Layout.duration(200).easing(Easing.out(Easing.ease))}
        >
            {title && <Text style={styles.titleText}>{title}</Text>}
            {convertedAmount !== null && convertedAmount !== 0 && (
                <Animated.Text style={styles.resultLabel}>
                    Converted Amount
                </Animated.Text>
            )}
            {isLoadingRate ? (
                <Animated.View style={styles.loadingContainer}>
                    <ActivityIndicator
                        size="small"
                        color={colors.primary.main}
                    />
                    <Animated.Text style={styles.loadingText}>
                        Fetching exchange rate...
                    </Animated.Text>
                </Animated.View>
            ) : rateUnavailable ? (
                <Animated.Text style={styles.errorText}>
                    Currency exchange not available
                </Animated.Text>
            ) : (
                <Animated.View
                    entering={FadeInDown.duration(200).easing(
                        Easing.out(Easing.ease),
                    )}
                >
                    {convertedAmount !== null && convertedAmount !== 0 && (
                        <Animated.Text style={styles.resultValue}>
                            {numericAmount > 0 &&
                            selectedDestination &&
                            convertedAmount != null
                                ? `${convertedAmount.toFixed(2)} ${
                                      selectedDestination.code
                                  }`
                                : '--'}
                        </Animated.Text>
                    )}
                    {selectedDestination && selectedSource && rate != null ? (
                        <>
                            <Animated.Text style={styles.rateText}>
                                1 {selectedSource.code} = {rate.toFixed(4)}{' '}
                                {selectedDestination.code}
                            </Animated.Text>
                            <Animated.Text style={styles.rateTimestamp}>
                                {formatRateTimestamp()}
                            </Animated.Text>
                        </>
                    ) : null}
                </Animated.View>
            )}
        </Animated.View>
    );
};

export default ConvertedAmount;

const styles = StyleSheet.create({
    resultContainer: {
        marginTop: 16,
        padding: 16,
        borderRadius: 16,
        backgroundColor: colors.blue[50],
        borderColor: colors.blue[400],
        borderWidth: 1,
    },
    titleText: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.text.primary,
        marginBottom: 12,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    resultLabel: {
        fontSize: 12,
        color: colors.text.secondary,
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    resultValue: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.text.primary,
        marginBottom: 4,
    },
    rateText: {
        fontSize: 14,
        color: colors.blue[600],
        fontWeight: '500',
    },
    rateTimestamp: {
        fontSize: 11,
        color: colors.text.tertiary,
        marginTop: 6,
    },
    errorText: {
        fontSize: 16,
        color: colors.semantic.error,
        fontWeight: '500',
    },
    loadingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 8,
    },
    loadingText: {
        fontSize: 14,
        color: colors.text.secondary,
    },
});

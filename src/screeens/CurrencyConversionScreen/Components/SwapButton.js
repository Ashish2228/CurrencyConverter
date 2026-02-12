import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import colors from '../../../styles/colors';

const SwapButton = ({ handleSwapCurrencies }) => {
    return (
        <View style={styles.swapContainer}>
            <TouchableOpacity
                style={styles.swapButton}
                activeOpacity={0.8}
                onPress={handleSwapCurrencies}
            >
                <Text style={styles.swapIconText}>⇅</Text>
            </TouchableOpacity>
        </View>
    );
};

export default SwapButton;

const styles = StyleSheet.create({
    swapContainer: {
        alignItems: 'center',
        marginBottom: 8,
    },
    swapButton: {
        height: 36,
        width: 36,
        borderRadius: 18,
        backgroundColor: colors.primary.main,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: colors.base.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 3,
    },
    swapIconText: {
        color: colors.base.white,
        fontSize: 18,
        fontWeight: '600',
    },
});

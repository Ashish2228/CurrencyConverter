import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import colors from '../../../styles/colors';

const ConversionCard = ({
    sourceFlag,
    sourceCode,
    amount,
    destinationFlag,
    destinationCode,
    result,
    timestamp,
    rate,
}) => {
    const formattedDate = new Date(timestamp).toLocaleString();
    return (
        <View style={styles.historyItem}>
            <View style={styles.historyRow}>
                <View style={styles.flagAmountBlock}>
                    <Text style={styles.flagText}>{sourceFlag}</Text>
                    <Text style={styles.historyAmountText}>
                        {amount.toFixed(2)} {sourceCode}
                    </Text>
                </View>

                <Text style={styles.historyArrowText}>→</Text>
                <View style={styles.flagAmountBlock}>
                    <Text style={styles.flagText}>{destinationFlag}</Text>
                    <Text style={styles.historyAmountText}>
                        {result.toFixed(2)} {destinationCode}
                    </Text>
                </View>
            </View>
            <Text style={styles.historyMetaText}>
                {formattedDate} • {destinationCode}
            </Text>
        </View>
    );
};

export default ConversionCard;

const styles = StyleSheet.create({
    flagAmountBlock: {
        alignItems: 'center',
        gap: 5,
    },
    historyItem: {
        borderWidth: 1,
        borderRadius: 15,
        borderColor: colors.blue[300],
        padding: 10,
    },
    historyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
        justifyContent: 'space-between',
    },
    flagText: {
        fontSize: 30,
    },
    historyAmountText: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.gray[500],
        borderWidth: 1,
        borderRadius: 10,
        padding: 5,
        borderColor: colors.blue[100],
        paddingHorizontal: 8,
    },
    historyMetaText: {
        fontSize: 11,
        color: colors.text.tertiary,
    },
});

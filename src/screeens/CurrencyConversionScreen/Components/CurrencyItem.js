import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import colors from '../../../styles/colors';

const CurrencyItem = ({ item, onPress, showRate }) => (
    <Pressable onPress={() => onPress(item)} style={styles.modalItem}>
        <Text style={styles.flagText}>{item.flag}</Text>
        <View style={styles.modalItemTextContainer}>
            <Text style={styles.modalItemCode}>{item.code}</Text>
            <Text style={styles.modalItemName}>{item.name}</Text>
        </View>
        {showRate && (
            <View style={styles.rateTag}>
                <Text style={styles.rateTagText}>Rate</Text>
            </View>
        )}
    </Pressable>
);

export default CurrencyItem;

const styles = StyleSheet.create({
    modalItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
    },
    flagText: {
        fontSize: 20,
    },
    modalItemTextContainer: {
        marginLeft: 8,
        flex: 1,
    },
    modalItemCode: {
        fontSize: 15,
        fontWeight: '600',
        color: colors.text.primary,
    },
    modalItemName: {
        fontSize: 12,
        color: colors.text.secondary,
    },
    rateTag: {
        backgroundColor: colors.green[100],
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },
    rateTagText: {
        fontSize: 10,
        fontWeight: '600',
        color: colors.green[700],
    },
});

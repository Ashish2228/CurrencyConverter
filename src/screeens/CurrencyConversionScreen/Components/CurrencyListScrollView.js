import { ScrollView, StyleSheet, Text } from 'react-native';
import React from 'react';
import colors from '../../../styles/colors';
import CurrencyItem from './CurrencyItem';

const CurrencyListScrollView = ({
    data,
    onSelectItem,
    getShowRate = () => false,
    emptyMessage = 'No currencies match your search.',
}) => (
    <ScrollView
        keyboardShouldPersistTaps="handled"
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={true}
    >
        {data?.length ? (
            data.map(item => (
                <CurrencyItem
                    key={item.code}
                    item={item}
                    onPress={onSelectItem}
                    showRate={getShowRate(item)}
                />
            ))
        ) : (
            <Text style={styles.emptyListText}>{emptyMessage}</Text>
        )}
    </ScrollView>
);

export default CurrencyListScrollView;

const styles = StyleSheet.create({
    list: {
        flex: 1,
    },
    listContent: {
        paddingBottom: 24,
    },
    emptyListText: {
        textAlign: 'center',
        paddingVertical: 16,
        fontSize: 13,
        color: colors.text.tertiary,
    },
});

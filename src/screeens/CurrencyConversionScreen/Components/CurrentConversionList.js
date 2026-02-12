import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import ConversionCard from './ConversionCard';
import { selectHistorySelector } from '../../../store/currencySlice';
import { useSelector } from 'react-redux';
import colors from '../../../styles/colors';
import { useNavigation } from '@react-navigation/native';

const CurrentConversionList = () => {
    const history = useSelector(selectHistorySelector);
    const navigation = useNavigation();
    return (
        <View style={styles.historyList}>
            <View style={styles.historyListHeader}>
                <Text style={styles.historyListTitle}>Recent Conversions</Text>
                <TouchableOpacity
                    onPress={() => navigation.navigate('HistoryScreen')}
                >
                    <Text style={styles.seeAllText}> History</Text>
                </TouchableOpacity>
            </View>
            {history?.slice(0, 3).map(item => (
                <ConversionCard key={item.id} {...item} />
            ))}
        </View>
    );
};

export default CurrentConversionList;

const styles = StyleSheet.create({
    historyList: {
        marginTop: 20,
        gap: 20,
    },
    historyListTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
    },
    historyListHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    seeAllText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.blue[700],
        textDecorationLine: 'underline',
        textTransform: 'uppercase',
    },
});

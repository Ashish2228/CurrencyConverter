import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import colors from '../styles/colors';

const OfflineBanner = () => {
    return (
        <View style={styles.banner}>
            <Text style={styles.icon}>📴</Text>
            <Text style={styles.text}>
                You're offline. Showing cached data. Conversions use last
                fetched rates.
            </Text>
        </View>
    );
};

export default OfflineBanner;

const styles = StyleSheet.create({
    banner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.orange[100],
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.orange[300],
    },
    icon: {
        fontSize: 16,
        marginRight: 8,
    },
    text: {
        fontSize: 13,
        color: colors.text.primary,
        flex: 1,
    },
});

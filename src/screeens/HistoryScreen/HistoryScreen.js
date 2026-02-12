import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import GenricHeader from '../../components/GenricHeader';
import TrendChart from '../../components/TrendChart';
import img from '../../assets';
import colors from '../../styles/colors';
import { useSelector } from 'react-redux';
import { selectHistorySelector } from '../../store/currencySlice';
import ConversionCard from '../CurrencyConversionScreen/Components/ConversionCard';

const HistoryScreen = ({ navigation }) => {
    const history = useSelector(selectHistorySelector);

    const renderItem = ({ item }) => {
        return <ConversionCard {...item} />;
    };

    return (
        <View style={styles.container}>
            <GenricHeader
                title="History"
                leftIcon={img.leftArrow}
                onPressLeft={navigation.goBack}
            />

            <View style={styles.content}>
                {history.length === 0 ? (
                    <Text style={styles.emptyText}>
                        No conversions yet. Perform a conversion to see it here.
                    </Text>
                ) : (
                    <>
                        <TrendChart history={history} />
                        <FlatList
                            showsVerticalScrollIndicator={false}
                            data={history}
                            keyExtractor={item => item.id}
                            renderItem={renderItem}
                            contentContainerStyle={styles.listContent}
                            maxToRenderPerBatch={10}
                            initialNumToRender={10}
                            windowSize={5}
                        />
                    </>
                )}
            </View>
        </View>
    );
};

export default HistoryScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.primary,
    },
    content: {
        flex: 1,
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 32,
        fontSize: 14,
        color: colors.text.secondary,
    },
    listContent: {
        paddingBottom: 24,
        gap: 20,
    },
});

import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import React from 'react';
import CustomModal from '../../../components/CustomModal';
import colors from '../../../styles/colors';
import CurrencyListScrollView from './CurrencyListScrollView';

const SourceModal = ({
    onRequestClose,
    visible,
    data,
    handleSelectSource,
}) => {
    const { height: windowHeight } = useWindowDimensions();
    const maxModalHeight = windowHeight * 0.7;

    return (
        <CustomModal onRequestClose={onRequestClose} visible={visible}>
            <View style={[styles.modalContent, { height: maxModalHeight }]}>
                <Text style={styles.modalTitle}>Select Source Currency</Text>
                <CurrencyListScrollView
                    data={data ?? []}
                    onSelectItem={handleSelectSource}
                />
            </View>
        </CustomModal>
    );
};

export default SourceModal;

const styles = StyleSheet.create({
    modalContent: {
        backgroundColor: colors.base.white,
        padding: 20,
        flexDirection: 'column',
    },
    modalTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
        marginBottom: 12,
    },
});

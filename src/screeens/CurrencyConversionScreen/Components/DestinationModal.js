import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    View,
    useWindowDimensions,
} from 'react-native';
import React from 'react';
import CustomModal from '../../../components/CustomModal';
import colors from '../../../styles/colors';
import img from '../../../assets';
import CurrencyListScrollView from './CurrencyListScrollView';

const DestinationModal = ({
    onRequestClose,
    visible,
    data,
    searchQuery,
    setSearchQuery,
    handleSelectDestination,
}) => {
    const { height: windowHeight } = useWindowDimensions();
    const maxModalHeight = windowHeight * 0.7;

    return (
        <CustomModal
            onRequestClose={() => {
                setSearchQuery('');
                onRequestClose();
            }}
            visible={visible}
        >
            <View style={[styles.modalContent, { height: maxModalHeight }]}>
                <Text style={styles.modalTitle}>
                    Select Destination Currency
                </Text>
                <View style={styles.searchContainer}>
                    <Image
                        source={img.search}
                        style={styles.searchIcon}
                        resizeMode="contain"
                    />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search by code or name"
                        placeholderTextColor={colors.text.tertiary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
                <CurrencyListScrollView
                    data={data}
                    onSelectItem={handleSelectDestination}
                    getShowRate={item => item.rate != null}
                    emptyMessage="No currencies match your search."
                />
            </View>
        </CustomModal>
    );
};

export default DestinationModal;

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
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.background.secondary,
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border.light,
        marginBottom: 8,
    },
    searchIcon: {
        height: 18,
        width: 18,
        tintColor: colors.gray[500],
        marginRight: 6,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: colors.text.primary,
        paddingVertical: 4,
    },
});

import { ActivityIndicator, Modal, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import colors from '../styles/colors';

const CustomLoader = ({ visible, message = 'Loading...', style }) => {
    return (
        <Modal
            visible={visible}
            transparent
            statusBarTranslucent
            animationType="fade"
        >
            <View style={styles.overlay}>
                <View style={[styles.container, style]}>
                    <ActivityIndicator
                        size="large"
                        color={colors.primary.main}
                    />
                    {message ? (
                        <Text style={styles.message}>{message}</Text>
                    ) : null}
                </View>
            </View>
        </Modal>
    );
};

export default CustomLoader;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        backgroundColor: colors.base.white,
        borderRadius: 16,
        padding: 32,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 160,
        shadowColor: colors.base.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
    },
    message: {
        marginTop: 16,
        fontSize: 14,
        color: colors.text.secondary,
        fontWeight: '500',
    },
});

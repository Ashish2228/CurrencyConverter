import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Animated from 'react-native-reanimated';
import img from '../../../assets';
import colors from '../../../styles/colors';

const CurrencySelectorComponent = ({
    flag,
    code,
    name,
    onPress,
    label = 'From',
}) => {
    return (
        <Animated.View style={[styles.section]}>
            <Text style={styles.label}>{label}</Text>
            <TouchableOpacity
                style={styles.selector}
                onPress={onPress}
                activeOpacity={0.7}
            >
                {flag ? (
                    <View style={styles.selectorContent}>
                        <Text style={styles.flagText}>{flag}</Text>
                        <View style={styles.selectorTextContainer}>
                            <Text style={styles.selectorCodeText}>{code}</Text>
                            <Text style={styles.selectorNameText}>{name}</Text>
                        </View>
                    </View>
                ) : (
                    <Text style={styles.placeholderText}>
                        Select source currency
                    </Text>
                )}
                <Image
                    source={img.downArrow}
                    style={styles.dropdownIcon}
                    resizeMode="contain"
                />
            </TouchableOpacity>
        </Animated.View>
    );
};

export default React.memo(CurrencySelectorComponent);

const styles = StyleSheet.create({
    section: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.text.secondary,
        marginBottom: 8,
    },
    selector: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.background.secondary,
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border.light,
    },
    flagText: {
        fontSize: 20,
    },
    selectorTextContainer: {
        marginLeft: 8,
    },
    selectorCodeText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
    },
    selectorNameText: {
        fontSize: 12,
        color: colors.text.secondary,
    },
    placeholderText: {
        fontSize: 14,
        color: colors.text.tertiary,
        flex: 1,
    },
    dropdownIcon: {
        height: 18,
        width: 18,
        marginLeft: 8,
        tintColor: colors.gray[500],
    },
    selectorContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
});

import { StyleSheet, Text, View } from 'react-native';
import React, { useMemo, useState } from 'react';
import { TextInput } from 'react-native-gesture-handler';
import colors from '../../../styles/colors';

const GenricInput = ({ selectedSource, amount, setAmount }) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleAmountChange = text => {
        if (text === '') {
            setAmount('');
            return;
        }
        if (/^\d*\.?\d*$/.test(text)) {
            setAmount(text);
        }
    };

    const onFocus = () => {
        setIsFocused(true);
    };

    const onBlur = () => {
        setIsFocused(false);
    };

    const borderStyle = useMemo(() => {
        return {
            borderWidth: isFocused ? 1 : StyleSheet.hairlineWidth,
            borderColor: isFocused ? colors.blue[600] : colors.border.default,
        };
    }, [isFocused]);

    return (
        <View style={styles.section}>
            <Text style={styles.label}>Amount</Text>
            <View style={[styles.amountRow, borderStyle]}>
                <TextInput
                    style={styles.amountInput}
                    keyboardType="decimal-pad"
                    value={amount}
                    onChangeText={handleAmountChange}
                    placeholder="Enter amount"
                    onFocus={onFocus}
                    onBlur={onBlur}
                    placeholderTextColor={colors.text.tertiary}
                />
                {selectedSource ? (
                    <Text style={styles.amountCurrencyCode}>
                        {selectedSource.code}
                    </Text>
                ) : null}
            </View>
        </View>
    );
};

export default GenricInput;

const styles = StyleSheet.create({
    section: {
        marginBottom: 16,
        marginTop: 30,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.text.secondary,
        marginBottom: 8,
    },
    amountRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.background.secondary,
        borderRadius: 12,
        paddingHorizontal: 12,

        height: 60,
    },
    amountCurrencyCode: {
        marginLeft: 12,
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.secondary,
    },
    amountInput: {
        flex: 1,
        paddingVertical: 10,
        fontSize: 16,
        color: colors.text.primary,
    },
});

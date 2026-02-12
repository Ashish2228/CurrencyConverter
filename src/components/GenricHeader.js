import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import colors from '../styles/colors';

const GenricHeader = ({
    title,
    leftIcon,
    rightIcon,
    onPressLeft,
    onPressRight,
    containerStyle,
    titleStyle,
}) => {
    return (
        <View style={[styles.container, containerStyle]}>
            <View style={styles.sideContainer}>
                {leftIcon ? (
                    <TouchableOpacity
                        onPress={onPressLeft}
                        disabled={!onPressLeft}
                        style={styles.iconTouchable}
                    >
                        <Image
                            resizeMode="contain"
                            style={styles.icon}
                            source={leftIcon}
                        />
                    </TouchableOpacity>
                ) : null}
                <View style={styles.titleContainer}>
                    {title ? (
                        <Text
                            style={[styles.titleText, titleStyle]}
                            numberOfLines={1}
                            ellipsizeMode="tail"
                        >
                            {title}
                        </Text>
                    ) : null}
                </View>
            </View>

            <View style={[styles.sideContainer, styles.rightSideContainer]}>
                {rightIcon ? (
                    <TouchableOpacity
                        onPress={onPressRight}
                        disabled={!onPressRight}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                        style={styles.iconTouchable}
                    >
                        {rightIcon}
                    </TouchableOpacity>
                ) : null}
            </View>
        </View>
    );
};

export default GenricHeader;

const styles = StyleSheet.create({
    container: {
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        backgroundColor: colors.base.white,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#E0E0E0',
    },
    icon: {
        height: 25,
        width: 25,
    },
    sideContainer: {
        width: 40,
        justifyContent: 'center',
        flexDirection: 'row',
    },
    rightSideContainer: {
        alignItems: 'flex-end',
    },
    iconTouchable: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 8,
    },
    titleText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#111827',
    },
});

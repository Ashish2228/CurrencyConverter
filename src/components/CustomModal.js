import React, { useEffect, useState } from 'react';
import { Modal, StyleSheet, Pressable, View } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    SlideInDown,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets/src/threads';
import colors from '../styles/colors';

const CustomModal = ({ visible, onRequestClose, children }) => {
    const [shouldRender, setShouldRender] = useState(visible);
    const backdropOpacity = useSharedValue(0);
    const translateY = useSharedValue(300);

    useEffect(() => {
        if (visible) {
            setShouldRender(true);
            backdropOpacity.value = withTiming(1, { duration: 250 });
            translateY.value = withTiming(0, { duration: 300 });
        } else {
            backdropOpacity.value = withTiming(0, { duration: 200 });
            translateY.value = withTiming(300, { duration: 250 }, finished => {
                if (finished) {
                    scheduleOnRN(setShouldRender, false);
                }
            });
        }
    }, [backdropOpacity, translateY, visible]);

    const backdropStyle = useAnimatedStyle(() => ({
        opacity: backdropOpacity.value,
    }));

    if (!shouldRender) return null;

    return (
        <Modal transparent animationType="none" visible={visible}>
            <Animated.View style={[styles.backdrop, backdropStyle]}>
                <Pressable
                    style={StyleSheet.absoluteFill}
                    onPress={onRequestClose}
                />
            </Animated.View>

            <Animated.View
                entering={SlideInDown.springify()
                    .damping(20)
                    .stiffness(140)
                    .mass(1)
                    .overshootClamping(true)}
                style={[styles.modal]}
            >
                <View style={styles.modalHeader} />
                {children}
            </Animated.View>
        </Modal>
    );
};

export default React.memo(CustomModal);

const styles = StyleSheet.create({
    backdrop: {
        ...StyleSheet.absoluteFill,
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modal: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
    },
    modalHeader: {
        height: 5,
        width: 60,
        backgroundColor: colors.base.white,
        marginBottom: 10,
        alignSelf: 'center',
        borderRadius: 10,
    },
});

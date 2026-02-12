import { NavigationContainer } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import StackRoutes from './routes/StackRoutes';
import OfflineBanner from './components/OfflineBanner';
import { useNetworkStatus } from './hooks/useNetworkStatus';

function App() {
    const { isConnected } = useNetworkStatus();

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.safeArea}>
                {!isConnected && <OfflineBanner />}
                <View style={styles.main}>
                    <NavigationContainer>
                        <StackRoutes />
                    </NavigationContainer>
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    main: {
        flex: 1,
    },
});

export default App;

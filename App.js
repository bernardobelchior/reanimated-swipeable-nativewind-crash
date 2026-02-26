import "./global.css";
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

function RightAction() {
    return (
        <TouchableOpacity className="bg-red-700" style={styles.rightAction}>
            <Text style={styles.rightActionText}>Delete</Text>
        </TouchableOpacity>
    );
}

function SwipeableRow() {
    return (
        <ReanimatedSwipeable
            renderRightActions={RightAction}
        >
            <View className="bg-white" style={styles.row}>
                <Text style={styles.rowText}>Swipe me left</Text>
            </View>
        </ReanimatedSwipeable>
    );
}

export default function App() {
    return (
        <GestureHandlerRootView style={styles.container}>
            <View className="p-4">
                <SwipeableRow/>
            </View>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
    },
    swipeableContainer: {
        marginHorizontal: 16,
        borderRadius: 8,
        overflow: 'hidden',
    },
    row: {
        padding: 20,
        justifyContent: 'center',
    },
    rowText: {
        fontSize: 16,
    },
    rightAction: {
        width: 80,
        justifyContent: 'center',
        alignItems: 'center',
    },
    rightActionText: {
        color: '#fff',
        fontWeight: '600',
    },
});

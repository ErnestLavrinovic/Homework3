import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    screenTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    adCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 16,
    },
    adImage: {
        width: '100%',
        height: 200,
        resizeMode: 'contain',
        backgroundColor: '#fff',
    },
    adContent: {
        padding: 14,
    },
    adTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: '#25332B',
        marginBottom: 8,
    },
    adPrice: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#344E41',
    },
});
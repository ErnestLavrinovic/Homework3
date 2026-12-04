import { Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { styles } from '../styles/styles';
import { sampleAds } from '../data/ads';

type Props = NativeStackScreenProps<RootStackParamList, 'AdDetails'>;

export default function AdDetailsScreen({ route }: Props) {
    const { adId } = route.params;
    const ad = sampleAds.find(item => item.id === adId);

    if (!ad) {
        return (
            <View style={styles.container}>
                <Text>Skelbimas nerastas.</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.screenTitle}>{ad.title}</Text>
            <Text>{ad.price} €</Text>
            <Text>{ad.description}</Text>
            <Text>Kategorija: {ad.category}</Text>
        </View>
    );
}
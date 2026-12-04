import { View, FlatList } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { styles } from '../styles/styles';
import { sampleAds } from '../data/ads';
import AdCard from '../components/AdCard';

type Props = NativeStackScreenProps<RootStackParamList, 'Ads'>;

export default function AdsScreen({ navigation }: Props) {
    return (
        <View style={styles.container}>
            <FlatList
                data={sampleAds}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <AdCard 
                    ad={item}
                    onPress={() => navigation.navigate('AdDetails', { adId: item.id })}
                    />
                )}
            />
        </View>
    )
}
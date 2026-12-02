import { Alert } from 'react-native';

export function confirmBreedRemoval(name, removeBreed) {
  Alert.alert(
    'Emin misiniz?',
    `${name} kaydedilenlerden çıkarılsın mı?`,
    [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Çıkar', style: 'destructive', onPress: () => removeBreed(name) },
    ],
    { cancelable: true },
  );
}

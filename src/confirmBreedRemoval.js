import { Alert } from 'react-native';

let removalDialogOpen = false;

export function confirmBreedRemoval(name, removeBreed) {
  if (removalDialogOpen) return;
  removalDialogOpen = true;

  function unlockDialog() {
    removalDialogOpen = false;
  }

  Alert.alert(
    'Emin misiniz?',
    `${name} kaydedilenlerden çıkarılsın mı?`,
    [
      { text: 'Vazgeç', style: 'cancel', onPress: unlockDialog },
      {
        text: 'Çıkar',
        style: 'destructive',
        onPress: () => {
          unlockDialog();
          removeBreed(name);
        },
      },
    ],
    { cancelable: true, onDismiss: unlockDialog },
  );
}

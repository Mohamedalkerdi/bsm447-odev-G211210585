import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSavedBreeds } from '../context/SavedBreedsContext';

export default function SavedBreedsStatus() {
  const { storageStatus, storageError, retryRestore } = useSavedBreeds();

  if (storageStatus === 'loading') {
    return (
      <Text accessibilityLiveRegion="polite" style={styles.message}>
        Kaydedilen ırklar yükleniyor…
      </Text>
    );
  }

  if (!storageError) return null;

  return (
    <View style={styles.feedback}>
      <Text accessibilityRole="alert" style={styles.message}>{storageError}</Text>
      {storageStatus === 'readError' && (
        <Pressable accessibilityRole="button" onPress={retryRestore} style={styles.button}>
          <Text style={styles.buttonText}>Kayıtları tekrar yükle</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  feedback: {
    alignItems: 'center',
    gap: 8,
  },
  message: {
    color: '#48594F',
    fontSize: 15,
    textAlign: 'center',
  },
  button: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#E2EDE5',
  },
  buttonText: {
    color: '#182D25',
    fontWeight: '600',
  },
});

import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import SavedBreedsStatus from '../components/SavedBreedsStatus';
import { useSavedBreeds } from '../context/SavedBreedsContext';

export default function SavedBreedsScreen({ navigation }) {
  const { savedBreeds, requestBreedRemoval, pendingBreedNames, storageStatus, storageError } = useSavedBreeds();

  if (storageStatus !== 'ready') {
    return (
      <View style={styles.empty}>
        <SavedBreedsStatus />
      </View>
    );
  }

  return (
    <FlatList
      data={savedBreeds}
      keyExtractor={(breed) => breed.name}
      contentContainerStyle={savedBreeds.length === 0 ? styles.empty : styles.listContent}
      ListHeaderComponent={storageError ? SavedBreedsStatus : null}
      ListEmptyComponent={<Text style={styles.message}>Henüz kayıt yok</Text>}
      renderItem={({ item }) => {
        const pending = pendingBreedNames.has(item.name);

        return (
          <View style={styles.row}>
            <Pressable
              accessibilityRole="button"
              onPress={() => navigation.navigate('Detay', { breed: item })}
              style={({ pressed }) => [styles.details, pressed && styles.pressed]}
            >
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.count}>Alt ırk sayısı: {item.subBreedCount}</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={pending ? `${item.name}: İşleniyor…` : `${item.name} kaydını çıkar`}
              accessibilityState={{ busy: pending, disabled: pending }}
              disabled={pending}
              onPress={() => requestBreedRemoval(item.name)}
              style={({ pressed }) => [styles.removeButton, pressed && styles.pressed]}
            >
              <Text style={styles.removeText}>{pending ? 'İşleniyor…' : 'Çıkar'}</Text>
            </Pressable>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    gap: 8,
  },
  empty: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 20,
  },
  message: {
    color: '#48594F',
    fontSize: 16,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#DCE3DA',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  details: {
    flex: 1,
    paddingVertical: 14,
  },
  name: {
    color: '#182D25',
    fontSize: 18,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  count: {
    color: '#48594F',
    fontSize: 14,
    marginTop: 4,
  },
  removeButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#E2EDE5',
  },
  removeText: {
    color: '#182D25',
    fontSize: 15,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.75,
  },
});
